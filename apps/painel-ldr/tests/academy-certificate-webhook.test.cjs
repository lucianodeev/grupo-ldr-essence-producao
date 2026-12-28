const assert = require("node:assert/strict");
const { createHmac } = require("node:crypto");
const test = require("node:test");
const { readFileSync } = require("node:fs");
const loader = require("./helpers/load-ts.cjs");

const secret = "whsec_synthetic_certificate_test";
const eventMetadata = {
  checkout_kind: "academy_certificate",
  order_id: "certificate-order",
  customer_id: "synthetic-student",
  catalog_key: "certificado_formacao_psicanalise",
};

function fixture(orderData = {}) {
  const receipts = new Set();
  const order = {
    id: eventMetadata.order_id,
    customer_id: eventMetadata.customer_id,
    catalog_key: eventMetadata.catalog_key,
    amount_cents: 990,
    currency: "EUR",
    payment_status: "pendente",
    status: "novo",
    stripe_checkout_session_id: "cs_test_certificate",
    metadata: { ...eventMetadata },
    ...orderData,
  };
  let writes = 0;
  const db = {
    from(table) {
      const chain = { select: () => chain, eq: () => chain };
      if (table === "orders") {
        chain.maybeSingle = async () => ({ data: { ...order } });
        chain.update = patch => {
          chain.in = async (_column, statuses) => {
            if (statuses.includes(order.payment_status)) {
              Object.assign(order, patch);
              writes++;
            }
            return {};
          };
          return chain;
        };
      } else {
        assert.equal(table, "stripe_webhook_events");
        chain.insert = ({ event_id }) => {
          chain.maybeSingle = async () => {
            if (receipts.has(event_id)) return { error: { code: "23505" } };
            receipts.add(event_id);
            return { data: { event_id } };
          };
          return chain;
        };
        chain.delete = () => ({ eq: async (_key, value) => receipts.delete(value) });
      }
      return chain;
    },
  };
  const load = loader({
    "@tanstack/react-router": { createFileRoute: () => route => route },
    "@/integrations/supabase/client.server": { supabaseAdmin: db },
  }, {
    Response, TextEncoder,
    process: { env: { STRIPE_WEBHOOK_SECRET: secret, STRIPE_SECRET_KEY: "sk_test_synthetic" } },
    console: { ...console, error: () => {} },
  });
  const post = load("routes/api/stripe/webhook.ts").Route.server.handlers.POST;
  async function send(id, type, patch = {}, live = false, signingSecret = secret) {
    const raw = JSON.stringify({
      id, type, livemode: live,
      data: { object: {
        id: "cs_test_certificate",
        payment_status: "paid",
        amount_total: 990,
        currency: "eur",
        payment_intent: "pi_test_certificate",
        metadata: eventMetadata,
        ...patch,
      } },
    });
    return deliver(raw, signingSecret);
  }
  async function deliver(raw, signingSecret = secret) {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = createHmac("sha256", signingSecret).update(`${timestamp}.${raw}`).digest("hex");
    return post({ request: new Request("https://example.invalid/api/stripe/webhook", {
      method: "POST", headers: { "stripe-signature": `t=${timestamp},v1=${signature}` }, body: raw,
    }) });
  }
  return { order, send, deliver, writes: () => writes };
}

test("the signed certificate webhook rejects inauthentic and mismatched confirmations", async () => {
  const f = fixture();
  for (const [id, patch, live, key] of [
    ["evt_different_signature", {}, false, "whsec_other_fixture"],
    ["evt_wrong_session", { id: "cs_test_other" }, false, secret],
    ["evt_wrong_amount", { amount_total: 991 }, false, secret],
    ["evt_wrong_currency", { currency: "brl" }, false, secret],
    ["evt_wrong_mode", {}, true, secret],
    ["evt_wrong_owner", { metadata: { ...eventMetadata, customer_id: "other-student" } }, false, secret],
  ]) {
    const response = await f.send(id, "checkout.session.completed", patch, live, key);
    assert.ok(response.status >= 400, id);
    assert.equal(f.order.payment_status, "pendente");
  }
  assert.equal(f.writes(), 0);
});

test("unpaid completion stays pending; confirmed payment is idempotent and a full refund is final", async () => {
  const f = fixture();
  const type = "checkout.session.completed";
  assert.equal((await f.send("evt_pending", type, { payment_status: "unpaid" })).status, 200);
  assert.equal(f.order.payment_status, "pendente");
  assert.equal((await f.send("evt_paid", type)).status, 200);
  assert.equal(f.order.payment_status, "pago");
  assert.equal(f.order.status, "concluido");
  assert.ok(f.order.metadata.paid_at);
  assert.equal((await (await f.send("evt_paid", type)).json()).duplicate, true);
  assert.equal(f.writes(), 1);
  assert.equal((await f.send("evt_refund", "charge.refunded", { amount: 990, amount_refunded: 990 })).status, 200);
  assert.equal(f.order.payment_status, "reembolsado");
  assert.equal((await f.send("evt_late_paid", type)).status, 200);
  assert.equal(f.order.payment_status, "reembolsado");
  assert.equal(f.writes(), 2);
});

const stripeEventFile = process.env.ACADEMY_STRIPE_EVENT_FILE;
if (stripeEventFile) test("an actual Stripe TEST completion releases the matching synthetic student order", async () => {
  const raw = readFileSync(stripeEventFile, "utf8");
  const event = JSON.parse(raw);
  const object = event.data.object;
  const metadata = object.metadata;
  assert.equal(event.livemode, false);
  assert.equal(event.type, "checkout.session.completed");
  assert.equal(object.payment_status, "paid");
  assert.equal(object.amount_total, 990);
  assert.equal(object.currency, "eur");
  assert.equal(metadata.catalog_key, "certificado_formacao_psicanalise");
  const f = fixture({
    id: metadata.order_id, customer_id: metadata.customer_id, catalog_key: metadata.catalog_key,
    stripe_checkout_session_id: object.id, metadata,
  });
  assert.equal(f.order.payment_status, "pendente");
  assert.equal((await f.deliver(raw)).status, 200);
  assert.equal(f.order.payment_status, "pago");
  assert.equal(f.order.status, "concluido");
  assert.equal((await (await f.deliver(raw)).json()).duplicate, true);
  assert.equal(f.writes(), 1);
});
