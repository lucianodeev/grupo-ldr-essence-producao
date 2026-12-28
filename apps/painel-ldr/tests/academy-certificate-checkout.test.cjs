const assert = require("node:assert/strict");
const test = require("node:test");
const loader = require("./helpers/load-ts.cjs");

function fixture({ eligible = true, orders = [] } = {}) {
  const calls = [];
  const db = {
    from(table) {
      assert.equal(table, "orders");
      const chain = {
        select: () => chain,
        eq: () => chain,
        order: async () => ({ data: orders }),
        upsert: async (order) => {
          calls.push(["order", order]);
          orders.push({ ...order, created_at: new Date().toISOString() });
          return {};
        },
        single: async () => ({ data: orders.at(-1) }),
        update: (patch) => {
          calls.push(["update", patch]);
          return chain;
        },
      };
      return chain;
    },
  };
  const load = loader({
    "@/integrations/supabase/client.server": { supabaseAdmin: db },
    "@/lib/client-portal.server": {
      resolveClient: async () => ({ status: "ok", customer: { id: "student", email: "student@example.invalid" } }),
    },
    "@/lib/psychoanalysis-commerce.server": {
      getPsychoanalysisOffer: async () => ({ certificateEligible: eligible }),
    },
    "@/lib/training-commerce.server": {
      isDoMamaoCertificateEligible: async () => eligible,
    },
    "@/lib/service-checkout-provider.server": {
      hostedServiceCheckout: async (order, metadata, expires, options) => {
        calls.push(["checkout", order, metadata, options.returnPath]);
        return { id: "cs_test_example", url: "https://checkout.stripe.com/example" };
      },
    },
  });
  return { calls, ...load("lib/academy-certificate-checkout.server.ts") };
}

test("certificate checkout rejects an ineligible student before creating an order", async () => {
  const f = fixture({ eligible: false });
  await assert.rejects(f.startAcademyCertificateCheckout("student", null, "EUR"), /indisponível/);
  assert.deepEqual(f.calls, []);
});

test("one-off certificate orders use fixed prices; pending orders do not unlock printing", async () => {
  for (const [currency, expected] of [["BRL", 3990], ["EUR", 990]]) {
    const f = fixture();
    await f.startAcademyCertificateCheckout("student", null, currency);
    const [, order] = f.calls[0];
    assert.equal(order.amount_cents, expected);
    assert.equal(order.currency, currency);
    assert.equal(order.metadata.checkout_kind, "academy_certificate");
    assert.equal(f.calls[1][3], "/cliente/treinamentos/psicanalise/certificado");
    assert.equal((await f.getPsychoanalysisCertificate("student", null)).certificatePaid, false);
  }
});

test("a paid certificate can be reopened without a new charge", async () => {
  const paidAt = "2026-01-10T12:00:00Z";
  const f = fixture({ orders: [{ payment_status: "pago", metadata: { paid_at: paidAt } }] });
  const result = await f.getPsychoanalysisCertificate("student", null);
  assert.equal(result.certificatePaid, true);
  assert.equal(result.issuedAt, paidAt);
  await assert.rejects(f.startAcademyCertificateCheckout("student", null, "EUR"), /já adquirido/);
  assert.deepEqual(f.calls, []);
});


test("Do Mamão ao Negócio uses its own certificate order and requires persisted eligibility", async () => {
  const blocked = fixture({ eligible: false });
  await assert.rejects(blocked.startAcademyCertificateCheckout("student", null, "BRL", "doMamao"), /indisponível/);
  assert.deepEqual(blocked.calls, []);
  const f = fixture();
  await f.startAcademyCertificateCheckout("student", null, "BRL", "doMamao");
  assert.equal(f.calls[0][1].catalog_key, "certificado_do_mamao_ao_negocio");
  assert.equal(f.calls[0][1].amount_cents, 3990);
  assert.equal(f.calls[1][3], "/cliente/treinamentos/do-mamao-ao-negocio");
  assert.equal((await f.getDoMamaoCertificatePayment("student", null)).certificatePaid, false);
});
