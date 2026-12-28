import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { ACADEMY_CERTIFICATE_PRICES } from "../apps/painel-ldr/src/lib/academy-certificate-pricing.ts";
import { hostedServiceCheckout } from "../apps/painel-ldr/src/lib/service-checkout-provider.server.ts";

const key = process.env.ACADEMY_STRIPE_TEST_KEY ?? "";
if (!/^sk_test_[A-Za-z0-9]+$/.test(key)) throw Error("The Stripe TEST secret is missing or invalid.");

const testCourses = [
  ["certificado_formacao_psicanalise", "/cliente/treinamentos/psicanalise/certificado"],
  ["certificado_do_mamao_ao_negocio", "/cliente/treinamentos/do-mamao-ao-negocio"],
];

async function stripeSession(id, action = "") {
  assert.match(id, /^cs_test_[A-Za-z0-9]+$/);
  const response = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}${action}`, {
    method: action ? "POST" : "GET",
    headers: { Authorization: `Bearer ${key}` },
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw Error(`Stripe TEST session request failed with HTTP ${response.status}.`);
  return response.json();
}

for (const [catalogKey, returnPath] of testCourses) {
  for (const [currency, amount] of Object.entries(ACADEMY_CERTIFICATE_PRICES)) {
    const id = randomUUID();
    const metadata = {
      checkout_kind: "academy_certificate",
      order_id: id,
      customer_id: randomUUID(),
      catalog_key: catalogKey,
      probe: "true",
    };
    const session = await hostedServiceCheckout({
      id, title: "LDR Academy · Test certificate", amount_cents: amount,
      currency, contact_email: null,
    }, metadata, Math.floor(Date.now() / 1000) + 3600, {
      env: { STRIPE_SECRET_KEY: key }, returnPath,
    });
    try {
      const actual = await stripeSession(session.id);
      assert.equal(actual.livemode, false);
      assert.equal(actual.mode, "payment");
      assert.equal(actual.status, "open");
      assert.equal(actual.payment_status, "unpaid");
      assert.equal(actual.amount_total, amount);
      assert.equal(actual.currency, currency.toLowerCase());
      assert.equal(actual.metadata.catalog_key, catalogKey);
      assert.equal(actual.metadata.checkout_kind, "academy_certificate");
    } finally {
      const closed = await stripeSession(session.id, "/expire");
      assert.equal(closed.livemode, false);
      assert.equal(closed.status, "expired");
    }
    console.log(`Stripe TEST verified and expired: ${catalogKey}, ${currency} ${amount} minor units.`);
  }
}
