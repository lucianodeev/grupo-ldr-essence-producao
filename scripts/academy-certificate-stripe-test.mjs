import { writeFile } from "node:fs/promises";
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

async function completedCheckoutEvent(matches, after) {
  const params = new URLSearchParams({ type: "checkout.session.completed", limit: "50" });
  if (after) params.set("created[gte]", String(after));
  for (let attempt = 0; attempt < 10; attempt++) {
    const response = await fetch(`https://api.stripe.com/v1/events?${params}`, {
      headers: { Authorization: `Bearer ${key}` },
      redirect: "error", signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw Error(`Stripe TEST event request failed with HTTP ${response.status}.`);
    const { data } = await response.json();
    const event = data.find(e => e.livemode === false && matches(e.data?.object));
    if (event) return event;
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  throw Error("The Stripe TEST completion event was not available.");
}

async function saveCompletionEvent(event) {
  const object = event.data.object;
  await writeFile(process.env.ACADEMY_STRIPE_EVENT_FILE, JSON.stringify({
    id: event.id, type: event.type, livemode: event.livemode,
    data: { object: {
      id: object.id, amount_total: object.amount_total, currency: object.currency,
      payment_status: object.payment_status, payment_intent: object.payment_intent,
      metadata: object.metadata,
    } },
  }), { mode: 0o600 });
}

if (process.argv.includes("--replay-test-payment")) {
  const after = Math.floor(Date.parse(process.env.ACADEMY_PROOF_FROM) / 1000);
  assert.ok(Number.isFinite(after), "A Stripe TEST event date is required.");
  const event = await completedCheckoutEvent(object =>
    object?.livemode === false && object.metadata?.probe === "true" &&
    object.metadata?.checkout_kind === "academy_certificate" &&
    object.metadata?.catalog_key === testCourses[0][0] &&
    object.payment_status === "paid" && object.amount_total === 990 && object.currency === "eur",
  after);
  await saveCompletionEvent(event);
  console.log("Retrieved the completed Stripe TEST certificate event for isolated replay.");
} else if (!process.argv.includes("--pay-one")) for (const [catalogKey, returnPath] of testCourses) {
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

if (process.argv.includes("--pay-one")) {
  const { chromium } = await import(process.env.ACADEMY_STRIPE_BROWSER_MODULE);
  const browser = await chromium.launch({ headless: true });
  const [catalogKey, returnPath] = testCourses[0];
  const id = randomUUID();
  let session;
  try {
    session = await hostedServiceCheckout({
      id, title: "LDR Academy · Test certificate", amount_cents: ACADEMY_CERTIFICATE_PRICES.EUR,
      currency: "EUR", contact_email: "ldr-certificate@example.invalid",
    }, {
      checkout_kind: "academy_certificate", order_id: id,
      customer_id: randomUUID(), catalog_key: catalogKey, probe: "true",
    }, Math.floor(Date.now() / 1000) + 3600, { env: { STRIPE_SECRET_KEY: key }, returnPath });
    const before = await stripeSession(session.id);
    assert.equal(before.livemode, false);
    assert.equal(before.payment_status, "unpaid");
    const page = await browser.newPage({ locale: "en-US" });
    await page.route("https://ldrecossistema.online/**", route => route.fulfill({ status: 200, body: "Synthetic return" }));
    await page.goto(session.url, { waitUntil: "domcontentloaded" });
    const cardSelector = '#cardNumber, input[autocomplete="cc-number"], input[name="cardNumber"]';
    for (let attempt = 0; attempt < 20; attempt++) {
      if (await Promise.any(page.frames().map(async frame => {
        if (await frame.locator(cardSelector).first().isVisible()) return true;
        throw Error();
      })).catch(() => false)) break;
      const choice = page.getByText(/^(Card|Credit or debit card|Pay with card)$/i).first();
      if (await choice.isVisible()) await choice.click({ timeout: 1000 }).catch(() => {});
      await page.waitForTimeout(500);
    }
    const cardFrame = (await Promise.all(page.frames().map(async frame =>
      await frame.locator(cardSelector).first().isVisible() ? frame : null))).find(Boolean);
    if (!cardFrame) {
      const fieldNames = await Promise.all(page.frames().map(frame => frame.locator("input").evaluateAll(inputs =>
        inputs.map(input => ({ id: input.id, name: input.name, autocomplete: input.autocomplete })))));
      console.log(JSON.stringify({ title: await page.title(), fields: fieldNames, frameCount: page.frames().length }));
      throw Error("Stripe TEST hosted card fields were unavailable to the test browser.");
    }
    await cardFrame.locator(cardSelector).first().fill("4242424242424242");
    await cardFrame.locator('#cardExpiry, input[autocomplete="cc-exp"], input[name="cardExpiry"]').first().fill("1234");
    await cardFrame.locator('#cardCvc, input[autocomplete="cc-csc"], input[name="cardCvc"]').first().fill("123");
    async function fillVisible(selector, value) {
      for (const frame of page.frames()) {
        try {
          for (const field of await frame.locator(selector).all()) {
            if (await field.isVisible() && await field.isEditable()) await field.fill(value, { timeout: 3000 });
          }
        } catch (error) {
          if (!frame.isDetached()) throw error;
        }
      }
    }
    for (const frame of page.frames()) {
      const country = frame.locator('select#billingCountry, select[autocomplete="country"]').first();
      if (await country.isVisible().catch(() => false) && await country.locator('option[value="US"]').count().catch(() => 0)) {
        await country.selectOption("US");
        break;
      }
    }
    await fillVisible('#billingName, input[autocomplete="cc-name"], input[name="billingName"], input[placeholder*="name on card" i]', "LDR Certificate Test");
    await fillVisible('#billingPostalCode, input[autocomplete="postal-code"], input[name="billingPostalCode"], input[placeholder*="ZIP" i]', "10001");
    for (const frame of page.frames()) {
      const save = frame.getByRole("checkbox", { name: /save my information|save.*faster|remember.*details/i }).first();
      if (await save.isVisible().catch(() => false) && await save.isChecked().catch(() => false)) await save.uncheck();
      const phoneCountry = frame.locator('select[name*="phone" i], select[id*="phone" i]').first();
      if (await phoneCountry.isVisible().catch(() => false) && await phoneCountry.locator('option[value="US"]').count().catch(() => 0)) {
        await phoneCountry.selectOption("US");
      }
    }
    await fillVisible('input[type="tel"], input[autocomplete="tel"], input[name*="phone" i], input[id*="phone" i]', "+12025550143");
    let clicked = false;
    for (let attempt = 0; !clicked && attempt < 8; attempt++) {
      for (const frame of page.frames()) {
        try {
          const explicit = frame.locator('button.SubmitButton, [data-testid="hosted-payment-submit-button"]').first();
          const pay = frame.getByRole("button", { name: /^(Pay|Payer|Pagar)(?! with | avec | com )( |$)/ }).last();
          const submit = await explicit.isVisible() ? explicit : pay;
          if (!(await submit.isVisible())) continue;
          await submit.click({ timeout: 5000 });
          clicked = true;
          break;
        } catch (error) {
          if (!frame.isDetached()) throw error;
        }
      }
      if (!clicked) await page.waitForTimeout(500);
    }
    if (!clicked) throw Error("Stripe TEST payment button was unavailable to the test browser.");
    let paid = await stripeSession(session.id);
    for (let attempt = 0; paid.payment_status !== "paid" && attempt < 12; attempt++) {
      await page.waitForTimeout(2000);
      paid = await stripeSession(session.id);
    }
    if (paid.payment_status !== "paid") {
      const alerts = await Promise.all(page.frames().map(frame => frame.getByRole("alert").allTextContents().catch(() => [])));
      console.log(JSON.stringify({ checkoutStatus: paid.status, paymentStatus: paid.payment_status, alerts: alerts.flat() }));
    }
    assert.equal(paid.livemode, false);
    assert.equal(paid.status, "complete");
    assert.equal(paid.payment_status, "paid");
    assert.equal(paid.amount_total, ACADEMY_CERTIFICATE_PRICES.EUR);
    assert.equal(paid.currency, "eur");
    assert.equal(paid.metadata.order_id, id);
    if (process.env.ACADEMY_STRIPE_EVENT_FILE) {
      const event = await completedCheckoutEvent(object => object?.id === session.id);
      await saveCompletionEvent(event);
    }
    console.log("Stripe TEST hosted payment confirmed: Psychoanalysis certificate, EUR 990 minor units.");
  } finally {
    await browser.close();
    if (session) {
      const state = await stripeSession(session.id);
      if (state.status === "open") await stripeSession(session.id, "/expire");
    }
  }
}
