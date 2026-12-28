import { useI18n } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/central/ui";
import { supabase } from "@/integrations/supabase/client";
import { useClientContext, useUpdateClientProfile } from "@/lib/client-portal-data";

const COPY = {
  "pt": {
    "title": "Meu perfil",
    "subtitle": "Seus dados de contato e acesso.",
    "name": "Nome completo",
    "phone": "Telefone",
    "email": "E-mail (não editável)",
    "saving": "Salvando…",
    "save": "Salvar alterações",
    "saved": "Dados atualizados.",
    "saveError": "Não foi possível salvar seus dados.",
    "security": "Segurança",
    "resetHint": "Enviaremos um link seguro para o seu e-mail para você definir uma nova senha.",
    "reset": "Redefinir senha",
    "sent": "Enviamos um link para você redefinir sua senha.",
    "sendError": "Não foi possível enviar o link. Tente novamente."
  },
  "en": {
    "title": "My profile",
    "subtitle": "Your contact and sign-in information.",
    "name": "Full name",
    "phone": "Phone",
    "email": "Email (read-only)",
    "saving": "Saving…",
    "save": "Save changes",
    "saved": "Profile updated.",
    "saveError": "Your profile could not be saved.",
    "security": "Security",
    "resetHint": "We will email you a secure link to set a new password.",
    "reset": "Reset password",
    "sent": "We sent you a link to reset your password.",
    "sendError": "We could not send the link. Try again."
  },
  "fr": {
    "title": "Mon profil",
    "subtitle": "Vos coordonnées et accès au compte.",
    "name": "Nom complet",
    "phone": "Téléphone",
    "email": "E-mail (lecture seule)",
    "saving": "Enregistrement…",
    "save": "Enregistrer les modifications",
    "saved": "Profil mis à jour.",
    "saveError": "Impossible d’enregistrer votre profil.",
    "security": "Sécurité",
    "resetHint": "Nous vous enverrons un lien sécurisé par e-mail pour définir un nouveau mot de passe.",
    "reset": "Réinitialiser le mot de passe",
    "sent": "Nous vous avons envoyé un lien de réinitialisation.",
    "sendError": "Impossible d’envoyer le lien. Réessayez."
  },
  "es": {
    "title": "Mi perfil",
    "subtitle": "Tus datos de contacto y acceso.",
    "name": "Nombre completo",
    "phone": "Teléfono",
    "email": "Correo electrónico (solo lectura)",
    "saving": "Guardando…",
    "save": "Guardar cambios",
    "saved": "Perfil actualizado.",
    "saveError": "No se pudo guardar tu perfil.",
    "security": "Seguridad",
    "resetHint": "Te enviaremos un enlace seguro por correo para definir una nueva contraseña.",
    "reset": "Restablecer contraseña",
    "sent": "Te enviamos un enlace para restablecer tu contraseña.",
    "sendError": "No se pudo enviar el enlace. Vuelve a intentarlo."
  }
} as const;

export const Route = createFileRoute("/_clientarea/cliente/perfil")({
  head: () => ({
    meta: [
      { title: "Meu perfil — Grupo LDR Essence" },
      { name: "description", content: "Atualize seus dados de contato e a senha de acesso." },
      { property: "og:title", content: "Meu perfil — Grupo LDR Essence" },
      { property: "og:description", content: "Dados de contato e segurança da sua conta." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClientProfile,
});

function ClientProfile() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const { data } = useClientContext();
  const update = useUpdateClientProfile();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  const customer = data?.status === "ok" ? data.customer : null;

  useEffect(() => {
    if (customer) {
      setFullName(customer.fullName);
      setPhone(customer.phone ?? "");
    }
  }, [customer]);

  async function handlePasswordReset() {
    if (!customer?.email) return;
    const redirectTo = new URL("/cliente/definir-senha", window.location.origin);
    redirectTo.searchParams.set("lang", locale);
    const { error } = await supabase.auth.resetPasswordForEmail(customer.email, {
      redirectTo: redirectTo.toString(),
    });
    if (error) {
      toast.error(t.sendError);
      return;
    }
    toast.success(t.sent);
  }

  return (
    <div>
      <PageHeader title={t.title} subtitle={t.subtitle} />
      <section className="s8-card max-w-xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            update.mutate({ fullName, phone: phone.trim() || null }, {
              onSuccess: () => toast.success(t.saved),
              onError: () => toast.error(t.saveError),
            });
          }}
        >
          <label className="s8-label" htmlFor="fullName">
            {t.name}
          </label>
          <input
            id="fullName"
            className="s8-field"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <label className="s8-label" htmlFor="phone">
            {t.phone}
          </label>
          <input
            id="phone"
            className="s8-field"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <label className="s8-label" htmlFor="email">
            {t.email}
          </label>
          <input id="email" className="s8-field" value={customer?.email ?? ""} disabled readOnly />

          <button
            type="submit"
            disabled={!customer || update.isPending}
            className="mt-5 rounded-lg bg-primary px-4 py-3 font-bold text-primary-foreground disabled:opacity-60"
          >
            {update.isPending ? t.saving : t.save}
          </button>
        </form>

        <div className="mt-6 border-t border-border pt-4">
          <h2 className="font-serif text-lg">{t.security}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {t.resetHint}
          </p>
          <button
            type="button"
            onClick={handlePasswordReset}
            disabled={!customer?.email}
            className="mt-3 rounded-lg border border-border px-4 py-2 text-sm font-bold text-primary hover:bg-accent"
          >
            {t.reset}
          </button>
        </div>
      </section>
    </div>
  );
}
