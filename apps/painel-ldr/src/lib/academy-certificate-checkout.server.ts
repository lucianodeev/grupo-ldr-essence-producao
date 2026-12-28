import { createHash } from "node:crypto";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { resolveClient } from "@/lib/client-portal.server";
import { getPsychoanalysisOffer } from "@/lib/psychoanalysis-commerce.server";
import { hostedServiceCheckout } from "@/lib/service-checkout-provider.server";
import {
  ACADEMY_CERTIFICATE_PRICES,
  type AcademyCertificateCurrency,
} from "@/lib/academy-certificate-pricing";

const KEY = "certificado_formacao_psicanalise";
const KIND = "academy_certificate";
const PATH = "/cliente/treinamentos/psicanalise/certificado";
const db = supabaseAdmin;

async function certificateContext(userId: string, email: string | null) {
  const account = await resolveClient(userId, email);
  if (account.status !== "ok") throw Error("Conta de aluno indisponível.");
  const offer = await getPsychoanalysisOffer(userId, email);
  const { data: orders, error } = await db.from("orders")
    .select("id,title,amount_cents,currency,contact_email,created_at,payment_status,metadata")
    .eq("customer_id", account.customer.id)
    .eq("catalog_key", KEY)
    .order("created_at", { ascending: false });
  if (error) throw Error("Não foi possível verificar o certificado.");
  return { customer: account.customer, offer, orders: orders ?? [] };
}

export async function getPsychoanalysisCertificate(userId: string, email: string | null) {
  const { offer, orders } = await certificateContext(userId, email);
  const paid = orders.find(order => order.payment_status === "pago");
  const metadata = paid?.metadata as { paid_at?: string } | null | undefined;
  return { ...offer, certificatePaid: Boolean(paid), issuedAt: metadata?.paid_at ?? null };
}

export async function startPsychoanalysisCertificateCheckout(
  userId: string, email: string | null, currency: AcademyCertificateCurrency,
) {
  const { customer, offer, orders } = await certificateContext(userId, email);
  if (!offer.certificateEligible) throw Error("Certificado ainda indisponível.");
  if (orders.some(order => order.payment_status === "pago")) throw Error("Certificado já adquirido.");
  const last = orders[0];
  const pending = last?.payment_status === "pendente" ? last : undefined;
  if (pending && pending.currency !== currency) throw Error("Já existe um pedido pendente em outra moeda.");
  // One attempt per account and previous order, including simultaneous clicks.
  const hash = createHash("sha256").update(`${customer.id}:${KEY}:${last?.id ?? "first"}`).digest("hex");
  const id = pending?.id ?? `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-8${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
  const metadata = { checkout_kind: KIND, order_id: id, customer_id: customer.id, catalog_key: KEY };
  if (!pending) {
    const { error } = await db.from("orders").upsert({
      id, order_number: "", customer_id: customer.id, contact_email: customer.email,
      title: "Certificado digital · Formação em Psicanálise",
      description: "Emissão avulsa de certificado digital",
      amount_cents: ACADEMY_CERTIFICATE_PRICES[currency], currency,
      catalog_key: KEY, service_type: "produto_digital", payment_status: "pendente",
      status: "novo", priority: "media", metadata,
    }, { onConflict: "id", ignoreDuplicates: true });
    if (error) throw Error("Não foi possível iniciar o pedido.");
  }
  const { data: order, error } = await db.from("orders")
    .select("id,title,amount_cents,currency,contact_email,created_at,payment_status")
    .eq("id", id).eq("customer_id", customer.id).eq("catalog_key", KEY).single();
  if (error || !order || order.amount_cents === null || order.payment_status !== "pendente" || order.currency !== currency) {
    throw Error("Pedido de certificado indisponível.");
  }
  const expires = Math.floor(Date.parse(order.created_at) / 1000) + 3600;
  const session = await hostedServiceCheckout({ ...order, amount_cents: order.amount_cents }, metadata, expires, {
    env: process.env, returnPath: PATH,
  });
  const { error: saveError } = await db.from("orders").update({ stripe_checkout_session_id: session.id })
    .eq("id", id).eq("payment_status", "pendente");
  if (saveError) throw Error("Não foi possível registrar o pagamento.");
  return { url: session.url };
}
