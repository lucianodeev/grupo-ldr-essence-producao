import type { Json } from "@/integrations/supabase/types";
import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

function emailOf(claims: Record<string, unknown>): string | null {
  const value = claims["email"];
  return typeof value === "string" ? value : null;
}

export const clientDoMamaoTrainingOffer = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { getDoMamaoTrainingOffer } = await import("@/lib/training-commerce.server");
    return getDoMamaoTrainingOffer(context.userId, emailOf(context.claims));
  });

export const clientCreateDoMamaoTrainingCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { market: "BR" | "INTL" }) => data)
  .handler(async ({ context, data }) => {
    const { createDoMamaoTrainingCheckout } = await import("@/lib/training-commerce.server");
    return createDoMamaoTrainingCheckout(context.userId, emailOf(context.claims), data.market);
  });

export const clientCreateDoMamaoProjectReviewCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { market: "BR" | "INTL" }) => data)
  .handler(async ({ context, data }) => {
    const { createDoMamaoProjectReviewCheckout } = await import("@/lib/training-commerce.server");
    return createDoMamaoProjectReviewCheckout(context.userId, emailOf(context.claims), data.market);
  });

export const clientDoMamaoTrainingExperience = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { getDoMamaoTrainingExperience } = await import("@/lib/training-commerce.server");
    const result = await getDoMamaoTrainingExperience(context.userId, emailOf(context.claims));
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { resolveClient } = await import("@/lib/client-portal.server");
    const client = await resolveClient(context.userId, emailOf(context.claims));
    let trainingState: Record<string, Json | undefined> = {};
    if (client.status === "ok") {
      const { data } = await supabaseAdmin
        .from("training_state")
        .select("state")
        .eq("training_id", result.trainingId)
        .eq("customer_id", client.customer.id)
        .maybeSingle();
      if (data?.state && typeof data.state === "object" && !Array.isArray(data.state)) trainingState = data.state;
    }
    return { ...result, html: "", trainingState, state: trainingState };
  });

export const clientSubmitDoMamaoProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { title: string; projectUrl?: string | null; projectText?: string | null }) => data)
  .handler(async ({ context, data }) => {
    const { submitDoMamaoProject } = await import("@/lib/training-commerce.server");
    return submitDoMamaoProject(context.userId, emailOf(context.claims), data);
  });

export const clientSaveDoMamaoTrainingState = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { state: Record<string, unknown> }) => data)
  .handler(async ({ context, data }) => {
    const { saveDoMamaoTrainingState } = await import("@/lib/training-commerce.server");
    return saveDoMamaoTrainingState(context.userId, emailOf(context.claims), data.state);
  });

export const clientDoMamaoCertificatePayment = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { getDoMamaoCertificatePayment } = await import("@/lib/academy-certificate-checkout.server");
    return getDoMamaoCertificatePayment(context.userId, emailOf(context.claims));
  });

export const clientStartDoMamaoCertificateCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { currency: "BRL" | "EUR" }) => {
    if (data?.currency !== "BRL" && data?.currency !== "EUR") throw Error("Moeda inválida.");
    return data;
  })
  .handler(async ({ context, data }) => {
    const { startAcademyCertificateCheckout } = await import("@/lib/academy-certificate-checkout.server");
    return startAcademyCertificateCheckout(context.userId, emailOf(context.claims), data.currency, "doMamao");
  });
