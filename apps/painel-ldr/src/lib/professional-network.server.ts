import { getRequest } from "@tanstack/react-start/server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { resolveRequestAuth } from "@/integrations/supabase/request-auth.server";
import { calculatePlatformSplit, DEFAULT_PLATFORM_FEE_PERCENT } from "@/lib/platform-fee";

const db = supabaseAdmin as unknown as { from: (table: string) => any; rpc: (name: string, args: Record<string, unknown>) => Promise<{ data: any; error: { message?: string } | null }> };
const PLATFORM = "LDR Essence — Rede Multidisciplinar de Saúde Mental e Bem-Estar";

function fail(message: string): never { throw new Error(message); }
function normEmail(value: string | null | undefined) { return value?.trim().toLowerCase() ?? null; }
function moneyInt(value: unknown) { const n = Number(value); return Number.isFinite(n) ? Math.round(n) : 0; }
function localSlotParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const weekdays: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return {
    weekday: weekdays[value("weekday")] ?? -1,
    time: `${value("hour")}:${value("minute")}`,
  };
}
function origin() {
  const req = getRequest();
  return process.env["CLIENT_PANEL_URL"]?.replace(/\/$/, "") || (req ? new URL(req.url).origin : "https://ldracademy.online");
}

type ClientSource = "social_clinic" | "professional_direct" | "ldr_generated";
async function getPlatformFeePercent() {
  if (!process.env["SUPABASE_SERVICE_ROLE_KEY"]) return DEFAULT_PLATFORM_FEE_PERCENT;
  const { data } = await db.from("platform_financial_config").select("numeric_value").eq("config_key", "platform_fee_percent").eq("active", true).maybeSingle();
  const percent = Number(data?.numeric_value ?? DEFAULT_PLATFORM_FEE_PERCENT);
  return Number.isFinite(percent) && percent >= 0 && percent <= 100 ? percent : DEFAULT_PLATFORM_FEE_PERCENT;
}

async function resolveLdrOneServiceDiscount(clientSource: ClientSource) {
  if (clientSource === "social_clinic") return { percent: 0, subscriptionId: null as string | null, billingCycle: null as string | null };
  try {
    const auth = await resolveRequestAuth();
    if (!auth.authenticated || !auth.userId) return { percent: 0, subscriptionId: null, billingCycle: null };
    const email = typeof auth.claims?.["email"] === "string" ? String(auth.claims["email"]) : null;
    const { resolveClient } = await import("@/lib/client-portal.server");
    const client = await resolveClient(auth.userId, email);
    if (client.status !== "ok") return { percent: 0, subscriptionId: null, billingCycle: null };
    const { data: subscription } = await db.from("ldr_pass_subscriptions").select("id,status,billing_cycle,current_period_end").eq("customer_id", client.customer.id).in("status", ["active","trialing"]).order("created_at", { ascending: false }).limit(1).maybeSingle();
    if (!subscription?.id) return { percent: 0, subscriptionId: null, billingCycle: null };
    if (subscription.current_period_end && new Date(subscription.current_period_end).getTime() <= Date.now()) return { percent: 0, subscriptionId: null, billingCycle: null };
    const billingCycle = String(subscription.billing_cycle || "");
    return { percent: billingCycle === "annual" ? 10 : billingCycle === "monthly" ? 5 : 0, subscriptionId: subscription.id as string, billingCycle };
  } catch {
    return { percent: 0, subscriptionId: null, billingCycle: null };
  }
}

async function ensureAccount(userId: string, email: string | null) {
  const { data: existing } = await db.from("professional_accounts").select("*").eq("auth_user_id", userId).maybeSingle();
  if (existing) return existing;
  const { data, error } = await db.from("professional_accounts").insert({ auth_user_id: userId, status: "incomplete", onboarding_step: 1 }).select("*").single();
  if (error || !data) fail("Não foi possível criar sua área profissional.");
  await db.from("audit_logs").insert({ actor_id: userId, actor_email: normEmail(email), action: "professional_network.account_created", target: data.id, details: {} });
  return data;
}

export async function getNetworkLanding() {
  const requestAuth = await resolveRequestAuth();
  if (!requestAuth.supabase) {
    return { categories: [], plans: [], profiles: [], events: [], config: [], directoryUnavailable: true };
  }
  const publicDb = requestAuth.supabase as unknown as { from: (table: string) => any };
  const configPromise = process.env["SUPABASE_SERVICE_ROLE_KEY"]
    ? db.from("platform_financial_config").select("config_key,numeric_value,text_value").eq("active", true)
    : Promise.resolve({ data: [] });

  const [{ data: categories }, { data: plans }, { data: profiles, error: profilesError }, { data: events }, { data: config }] = await Promise.all([
    publicDb.from("professional_categories").select("id,slug,name_pt,name_en,name_fr,name_es,active,sort_order").eq("active", true).order("sort_order"),
    Promise.resolve({ data: [] }),
    publicDb.from("professional_profiles").select("id,slug,display_name,professional_title,category_id,city,country_code,languages,online_enabled,in_person_enabled,public_region,photo_url,about,specialties,identity_verified,documents_verified,profile_verified,view_count").eq("is_public", true).eq("profile_status", "active").eq("compliance_status", "approved").order("display_name"),
    publicDb.from("professional_events").select("id,event_type,title,description,instructor,starts_at,ends_at,timezone,published,access_tier").eq("published", true).eq("access_tier", "free").gte("starts_at", new Date().toISOString()).order("starts_at").limit(8),
    configPromise,
  ]);
  return { categories: categories ?? [], plans: plans ?? [], profiles: profiles ?? [], events: events ?? [], config: config ?? [], directoryUnavailable: Boolean(profilesError) };
}

export async function getPublicProfessional(slug: string) {
  const requestAuth = await resolveRequestAuth();
  const publicDb = requestAuth.supabase as unknown as { from: (table: string) => any };
  const { data: profile } = await publicDb.from("professional_profiles").select("id,slug,display_name,professional_title,category_id,city,country_code,languages,online_enabled,in_person_enabled,public_region,photo_url,about,experience_summary,education_summary,specialties,identity_verified,documents_verified,profile_verified,view_count").eq("slug", slug).eq("is_public", true).eq("profile_status", "active").eq("compliance_status", "approved").maybeSingle();
  if (!profile) return null;
  const [{ data: category }, { data: services }, { data: availability }, { data: reviews }] = await Promise.all([
    publicDb.from("professional_categories").select("slug,name_pt,name_en,name_fr,name_es").eq("id", profile.category_id).maybeSingle(),
    publicDb.from("professional_services").select("id,name,description,modality,duration_minutes,currency,price_cents,city,public_location,booking_enabled,active,sort_order").eq("professional_profile_id", profile.id).eq("active", true).eq("approval_status", "approved").order("sort_order"),
    publicDb.from("professional_availability").select("id,professional_service_id,weekday,start_time,end_time,timezone,slot_interval_minutes,buffer_minutes,modality,location_label,effective_from,effective_until").eq("professional_profile_id", profile.id).eq("active", true),
    publicDb.from("professional_reviews").select("id,rating,body,created_at").eq("professional_profile_id", profile.id).eq("status", "published").order("created_at", { ascending: false }).limit(12),
  ]);
  if (process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
    void db.from("professional_profiles").update({ view_count: Number(profile.view_count ?? 0) + 1 }).eq("id", profile.id);
  }
  return { profile, category, services: services ?? [], availability: availability ?? [], reviews: reviews ?? [] };
}

export async function getProfessionalDashboard(userId: string, email: string | null) {
  const account = await ensureAccount(userId, email);
  const { data: profile } = await db.from("professional_profiles").select("*").eq("professional_account_id", account.id).maybeSingle();
  const [{ data: subscription }, { data: plans }, { data: bookings }, { data: payments }, { data: balances }, { data: payouts }, { data: documents }, { data: events }, { data: community }, { data: services }, { data: availability, error: availabilityError }, { data: categories }, { data: config }] = await Promise.all([
    Promise.resolve({ data: null }),
    Promise.resolve({ data: [] }),
    profile ? db.from("marketplace_bookings").select("id,customer_name,service_provider_type,modality,starts_at,ends_at,status,gross_amount_cents,currency,professional_services(name)").eq("professional_profile_id", profile.id).order("starts_at", { ascending: false }).limit(50) : Promise.resolve({ data: [] }),
    db.from("marketplace_payments").select("id,status,gross_amount_cents,platform_fee_cents,payment_fee_cents,refund_amount_cents,adjustment_cents,provider_net_cents,currency,paid_at,created_at").eq("professional_account_id", account.id).order("created_at", { ascending: false }).limit(100),
    db.from("provider_balances").select("*").eq("professional_account_id", account.id),
    db.from("payouts").select("*").eq("professional_account_id", account.id).order("period_end", { ascending: false }).limit(24),
    db.from("payout_documents").select("id,payout_id,document_type,original_filename,period_start,period_end,declared_amount_cents,currency,status,uploaded_at,rejection_reason").eq("professional_account_id", account.id).order("uploaded_at", { ascending: false }).limit(50),
    db.from("professional_events").select("id,event_type,title,description,instructor,starts_at,ends_at,timezone,meeting_url,published,access_tier").eq("published", true).gte("starts_at", new Date().toISOString()).order("starts_at").limit(12),
    db.from("community_posts").select("id,post_type,title,body,locale,published_at,created_at,access_tier").eq("published", true).order("published_at", { ascending: false }).limit(20),
    profile ? db.from("professional_services").select("*").eq("professional_profile_id", profile.id).order("sort_order") : Promise.resolve({ data: [] }),
    profile ? db.from("professional_availability").select("*").eq("professional_profile_id", profile.id).eq("active", true).order("weekday").order("start_time") : Promise.resolve({ data: [] }),
    db.from("professional_categories").select("id,slug,name_pt,name_en,name_fr,name_es,regulated_by_default,requires_admin_review").eq("active", true).order("sort_order"),
    db.from("platform_financial_config").select("config_key,numeric_value,text_value,json_value").eq("active", true),
  ]);
  if (availabilityError) throw availabilityError;
  const planCode = null;
  const visibleEvents = events ?? [];
  const visibleCommunity = community ?? [];
  const access = { planCode, free: true, community: true, liveTraining: true, mentoriaS8: true };
  const legacyComplete = Boolean(account.onboarding_completed || account.status === "approved" || account.status === "active" || (profile?.is_public && profile?.compliance_status === "approved"));
  const requiredProfile = profile ? {
    photo: Boolean(profile.photo_url), name: Boolean(profile.display_name?.trim()), title: Boolean(profile.professional_title?.trim()), category: Boolean(profile.category_id),
    city: Boolean(profile.city?.trim()), languages: Array.isArray(profile.languages) && profile.languages.length > 0, about: Boolean(profile.about?.trim()),
    experience: Boolean(profile.experience_summary?.trim()), education: Boolean(profile.education_summary?.trim()), specialties: Array.isArray(profile.specialties) && profile.specialties.length > 0,
    modality: Boolean(profile.online_enabled || profile.in_person_enabled),
  } : {};
  const missingProfileFields = legacyComplete ? [] : Object.entries(requiredProfile).filter(([,ok])=>!ok).map(([key])=>key);
  const profileCompletion = legacyComplete ? 100 : Math.round((Object.values(requiredProfile).filter(Boolean).length / Math.max(1,Object.keys(requiredProfile).length))*100);
  return { account, profile, profileCompletion, missingProfileFields, legacyComplete, subscription: subscription ?? null, plans: plans ?? [], bookings: bookings ?? [], payments: payments ?? [], balances: balances ?? [], payouts: payouts ?? [], documents: documents ?? [], events: visibleEvents, community: visibleCommunity, services: services ?? [], availability: availability ?? [], categories: categories ?? [], config: config ?? [], access };
}

export async function saveProfessionalOnboarding(userId: string, email: string | null, input: { step: number; countryCode?: string; currency?: "EUR"|"BRL"; displayName?: string; slug?: string; professionalTitle?: string; categoryId?: string; city?: string; languages?: string[]; onlineEnabled?: boolean; inPersonEnabled?: boolean; about?: string; experienceSummary?: string; educationSummary?: string; specialties?: string[] }) {
  const account = await ensureAccount(userId, email);
  const step = Math.max(1, Math.min(7, Number(input.step || 1)));
  // The country step runs before identification fields are shown.
  if (step <= 2) {
    const accountPatch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (input.countryCode) accountPatch["country_code"] = input.countryCode.toUpperCase();
    if (input.currency) accountPatch["preferred_currency"] = input.currency;
    if (!account.onboarding_completed) accountPatch["onboarding_step"] = step;
    const { error } = await db.from("professional_accounts").update(accountPatch).eq("id", account.id);
    if (error) throw error;
    return getProfessionalDashboard(userId, email);
  }
  if (!input.displayName?.trim() || !input.professionalTitle?.trim() || !input.categoryId) fail("Preencha nome, título e categoria.");
  const { data: current } = await db.from("professional_profiles").select("*").eq("professional_account_id", account.id).maybeSingle();
  const alreadyApproved = Boolean(current?.is_public && current?.profile_status === "active" && current?.compliance_status === "approved");
  const slug = (input.slug || current?.slug || input.displayName).toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 80);
  const payload: Record<string,unknown> = {
    professional_account_id: account.id, slug, display_name: input.displayName.trim(), professional_title: input.professionalTitle.trim(), category_id: input.categoryId,
    city: input.city?.trim() || null, country_code: (input.countryCode || account.country_code || "BE").toUpperCase(), languages: input.languages?.length ? input.languages : [],
    online_enabled: Boolean(input.onlineEnabled), in_person_enabled: Boolean(input.inPersonEnabled), about: input.about?.trim() || null,
    experience_summary: input.experienceSummary?.trim() || null, education_summary: input.educationSummary?.trim() || null, specialties: input.specialties ?? [], updated_at: new Date().toISOString(),
  };
  if (!alreadyApproved) Object.assign(payload,{ compliance_status:"needs_review", profile_status:"draft", is_public:false });
  if (current) { const {error}=await db.from("professional_profiles").update(payload).eq("id",current.id); if(error)throw error; }
  else { const {error}=await db.from("professional_profiles").insert(payload); if(error?.code==="23505")fail("Este endereço público já está em uso. Ajuste o nome/slug."); if(error)throw error; }
  const merged={...(current??{}),...payload};
  const complete = alreadyApproved || Boolean(account.onboarding_completed) || Boolean(merged.photo_url && String(merged.display_name||"").trim() && String(merged.professional_title||"").trim() && merged.category_id && String(merged.city||"").trim() && Array.isArray(merged.languages) && merged.languages.length && String(merged.about||"").trim() && String(merged.experience_summary||"").trim() && String(merged.education_summary||"").trim() && Array.isArray(merged.specialties) && merged.specialties.length && (merged.online_enabled || merged.in_person_enabled));
  const accountPatch: Record<string,unknown>={updated_at:new Date().toISOString()};
  if(input.countryCode)accountPatch["country_code"]=input.countryCode.toUpperCase(); if(input.currency)accountPatch["preferred_currency"]=input.currency;
  if(alreadyApproved){accountPatch["onboarding_step"]=7;accountPatch["onboarding_completed"]=true;}
  else if(step>=7 && complete){
    accountPatch["onboarding_step"]=7; accountPatch["onboarding_completed"]=true; accountPatch["status"]="active";
    const publishedAt=new Date().toISOString();
    Object.assign(payload,{compliance_status:"approved",profile_status:"active",is_public:true});
    const {error:publishError}=await db.from("professional_profiles").update({compliance_status:"approved",profile_status:"active",is_public:true,updated_at:publishedAt}).eq("professional_account_id",account.id);
    if(publishError)throw publishError;
  }
  else {accountPatch["onboarding_step"]=Math.min(step,6);accountPatch["onboarding_completed"]=false;accountPatch["status"]="incomplete";}
  const { error: accountError } = await db.from("professional_accounts").update(accountPatch).eq("id",account.id);
  if (accountError) throw accountError;
  if(step>=7 && !complete) fail("Complete 100% do perfil antes de publicar. A foto é obrigatória; vídeo, agenda e serviços são opcionais para a completude.");
  return getProfessionalDashboard(userId,email);
}

export async function addProfessionalAvailability(userId: string, email: string | null, input: { serviceId?: string | null; weekday: number; startTime: string; endTime: string; timezone: string; intervalMinutes?: number; bufferMinutes?: number; modality?: "online"|"in_person"|"both"; locationLabel?: string | null }) {
  const account = await ensureAccount(userId, email);
  const { data: profile } = await db.from("professional_profiles").select("id").eq("professional_account_id", account.id).maybeSingle();
  if (!profile) fail("Complete seu perfil antes de configurar a agenda.");
  if (input.serviceId) {
    const { data: service } = await db.from("professional_services").select("id").eq("id", input.serviceId).eq("professional_profile_id", profile.id).maybeSingle();
    if (!service) fail("Serviço inválido.");
  }
  const { error } = await db.from("professional_availability").insert({ professional_profile_id: profile.id, professional_service_id: input.serviceId || null, weekday: input.weekday, start_time: input.startTime, end_time: input.endTime, timezone: input.timezone || "Europe/Brussels", slot_interval_minutes: input.intervalMinutes || 30, buffer_minutes: input.bufferMinutes || 0, modality: input.modality || "both", location_label: input.locationLabel?.trim() || null });
  if (error) throw error;
  return { ok: true as const };
}

export async function createProfessionalSubscriptionCheckout(_userId: string, _email: string | null, _planId: string, _sellerReferral: string | null = null) {
  fail("A participação profissional é gratuita e não possui mensalidade. Cadastre seus serviços e aguarde a verificação do perfil.");
}

export async function createMarketplaceBookingCheckout(input: { profileSlug: string; serviceId: string; startAt: string; customerName: string; customerEmail: string; timezone: string; modality: "online"|"in_person"; clientSource?: ClientSource }) {
  const name = input.customerName.trim();
  const mail = normEmail(input.customerEmail);
  if (name.length < 2 || !mail?.includes("@")) fail("Informe nome e e-mail válidos.");
  const start = new Date(input.startAt);
  if (!Number.isFinite(start.getTime()) || start.getTime() < Date.now() + 5 * 60_000) fail("Horário inválido ou já muito próximo.");
  const { data: profile } = await db.from("professional_profiles").select("id,professional_account_id,display_name,country_code").eq("slug", input.profileSlug).eq("is_public", true).eq("profile_status", "active").eq("compliance_status", "approved").maybeSingle();
  if (!profile) fail("Profissional indisponível.");
  const { data: service } = await db.from("professional_services").select("id,name,modality,duration_minutes,currency,price_cents,booking_enabled,public_location,available_for_social").eq("id", input.serviceId).eq("professional_profile_id", profile.id).eq("active", true).eq("approval_status", "approved").eq("booking_enabled", true).maybeSingle();
  if (!service || !service.currency || service.price_cents == null) fail("Este serviço ainda não está disponível para checkout.");
  if (service.modality !== "both" && service.modality !== input.modality) fail("Modalidade indisponível para este serviço.");
  const { data: rules } = await db.from("professional_availability").select("weekday,start_time,end_time,timezone,modality,effective_from,effective_until").eq("professional_profile_id", profile.id).eq("active", true).or(`professional_service_id.eq.${service.id},professional_service_id.is.null`);
  const matching = (rules ?? []).some((r: any) => {
    if (r.modality && r.modality !== "both" && r.modality !== input.modality) return false;
    const lp = localSlotParts(start, r.timezone || input.timezone || "Europe/Brussels");
    return Number(r.weekday) === lp.weekday && String(lp.time) >= String(r.start_time) && String(lp.time) < String(r.end_time);
  });
  if (!matching) fail("Este horário não está dentro da disponibilidade publicada.");
  const end = new Date(start.getTime() + Number(service.duration_minutes) * 60_000);
  const { data: blocked } = await db.from("professional_unavailability").select("id").eq("professional_profile_id", profile.id).lt("starts_at", end.toISOString()).gt("ends_at", start.toISOString()).limit(1);
  if ((blocked ?? []).length) fail("Este horário está indisponível.");
  const clientSource: ClientSource = input.clientSource === "social_clinic" || input.clientSource === "professional_direct" ? input.clientSource : "ldr_generated";
  if (clientSource === "social_clinic" && !service.available_for_social) fail("Este profissional não disponibilizou este serviço na Clínica Social.");
  const socialGross = String(service.currency).toUpperCase() === "BRL" ? 8000 : String(service.currency).toUpperCase() === "EUR" ? 3000 : null;
  const baseGross = clientSource === "social_clinic" && socialGross != null ? socialGross : moneyInt(service.price_cents);
  const oneBenefit = await resolveLdrOneServiceDiscount(clientSource);
  const discountCents = oneBenefit.percent > 0 ? Math.round(baseGross * oneBenefit.percent / 100) : 0;
  const gross = Math.max(0, baseGross - discountCents);
  const feePercent = await getPlatformFeePercent();
  const split = calculatePlatformSplit(gross, feePercent);
  const rate = feePercent / 100;
  const platformFee = split.platformFeeCents;
  const providerNet = split.professionalNetCents;
  const { data: booking, error: bookingError } = await db.from("marketplace_bookings").insert({ professional_profile_id: profile.id, professional_service_id: service.id, customer_name: name, customer_email: mail, modality: input.modality, starts_at: start.toISOString(), ends_at: end.toISOString(), timezone: input.timezone || "Europe/Brussels", gross_amount_cents: gross, currency: service.currency, provider_label: profile.display_name, service_provider_type: "network_professional", checkout_expires_at: new Date(Date.now() + 30 * 60_000).toISOString() }).select("id").single();
  if (bookingError?.code === "23505") fail("Esse horário acabou de ser reservado. Escolha outro.");
  if (bookingError || !booking) fail("Não foi possível reservar o horário.");
  const { data: payment, error: paymentError } = await db.from("marketplace_payments").insert({ booking_id: booking.id, professional_account_id: profile.professional_account_id, status: "pending", gross_amount_cents: gross, platform_fee_cents: platformFee, provider_net_cents: providerNet, platform_fee_rate: rate, platform_fee_percent_at_transaction: feePercent, currency: service.currency }).select("id").single();
  if (paymentError || !payment) { await db.from("marketplace_bookings").delete().eq("id", booking.id); fail("Não foi possível preparar o pagamento."); }
  const secret = process.env["STRIPE_SECRET_KEY"];
  if (!secret) fail("Checkout indisponível.");
  const params = new URLSearchParams();
  params.set("mode", "payment");
  params.set("line_items[0][price_data][currency]", String(service.currency).toLowerCase());
  params.set("line_items[0][price_data][unit_amount]", String(gross));
  params.set("line_items[0][price_data][product_data][name]", `${service.name} — ${profile.display_name}`);
  params.set("line_items[0][quantity]", "1");
  params.set("customer_email", mail);
  params.set("success_url", clientSource === "social_clinic" ? `${origin()}/clinica-social?booking=success` : `${origin()}/profissional/${input.profileSlug}?booking=success`);
  params.set("cancel_url", clientSource === "social_clinic" ? `${origin()}/clinica-social?booking=cancel` : `${origin()}/profissional/${input.profileSlug}?booking=cancel`);
  params.set("expires_at", String(Math.floor(Date.now() / 1000) + 30 * 60));
  params.set("metadata[checkout_kind]", "marketplace_booking");
  params.set("metadata[booking_id]", booking.id);
  params.set("metadata[payment_id]", payment.id);
  params.set("metadata[professional_account_id]", profile.professional_account_id);
  params.set("metadata[client_source]", clientSource);
  params.set("metadata[commission_rate]", String(rate));
  params.set("payment_intent_data[metadata][checkout_kind]", "marketplace_booking");
  params.set("payment_intent_data[metadata][booking_id]", booking.id);
  params.set("payment_intent_data[metadata][payment_id]", payment.id);
  params.set("payment_intent_data[metadata][professional_account_id]", profile.professional_account_id);
  params.set("payment_intent_data[metadata][client_source]", clientSource);
  params.set("payment_intent_data[metadata][commission_rate]", String(rate));
  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", { method: "POST", headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/x-www-form-urlencoded", "Idempotency-Key": `booking-${booking.id}` }, body: params });
  const session = await response.json() as { id?: string; url?: string; error?: { message?: string } };
  if (!response.ok || !session.id || !session.url) { await db.from("marketplace_bookings").update({ status: "cancelled_client" }).eq("id", booking.id); fail(session.error?.message || "Não foi possível abrir o checkout."); }
  await db.from("marketplace_payments").update({ stripe_checkout_session_id: session.id }).eq("id", payment.id);
  await db.from("audit_logs").insert({ action: "professional_network.booking_source", target: booking.id, actor_email: mail, details: { client_source: clientSource, commission_rate: rate, platform_fee_cents: platformFee, professional_account_id: profile.professional_account_id, base_gross_amount_cents: baseGross, ldr_one_discount_percent: oneBenefit.percent, ldr_one_discount_cents: discountCents, ldr_one_subscription_id: oneBenefit.subscriptionId, ldr_one_billing_cycle: oneBenefit.billingCycle } });
  return { url: session.url, discountPercent: oneBenefit.percent, discountCents, baseGrossAmountCents: baseGross, grossAmountCents: gross };
}
