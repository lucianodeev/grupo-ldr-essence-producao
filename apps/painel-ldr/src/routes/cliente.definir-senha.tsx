import { useI18n } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";
import { ClientAuthShell } from "./cliente.login";

const COPY = {
  "pt": {
    "title": "Definir senha",
    "subtitle": "Escolha uma senha para acessar sua área.",
    "short": "Use ao menos 8 caracteres.",
    "mismatch": "As senhas não coincidem.",
    "failed": "Não foi possível definir a senha. Solicite um novo link.",
    "done": "Senha definida com sucesso.",
    "password": "Nova senha",
    "confirm": "Repetir senha",
    "saving": "Salvando…",
    "save": "Salvar senha",
    "missing": "Abra esta página pelo link enviado ao seu e-mail para definir a senha."
  },
  "en": {
    "title": "Set password",
    "subtitle": "Choose a password for your account.",
    "short": "Use at least 8 characters.",
    "mismatch": "The passwords do not match.",
    "failed": "We could not set the password. Request a new link.",
    "done": "Password set successfully.",
    "password": "New password",
    "confirm": "Repeat password",
    "saving": "Saving…",
    "save": "Save password",
    "missing": "Open the link we emailed you to set your password."
  },
  "fr": {
    "title": "Définir un mot de passe",
    "subtitle": "Choisissez un mot de passe pour votre compte.",
    "short": "Utilisez au moins 8 caractères.",
    "mismatch": "Les mots de passe ne correspondent pas.",
    "failed": "Impossible de définir le mot de passe. Demandez un nouveau lien.",
    "done": "Mot de passe enregistré.",
    "password": "Nouveau mot de passe",
    "confirm": "Répéter le mot de passe",
    "saving": "Enregistrement…",
    "save": "Enregistrer le mot de passe",
    "missing": "Ouvrez le lien reçu par e-mail pour définir votre mot de passe."
  },
  "es": {
    "title": "Definir contraseña",
    "subtitle": "Elige una contraseña para tu cuenta.",
    "short": "Usa al menos 8 caracteres.",
    "mismatch": "Las contraseñas no coinciden.",
    "failed": "No se pudo definir la contraseña. Solicita un nuevo enlace.",
    "done": "Contraseña guardada.",
    "password": "Nueva contraseña",
    "confirm": "Repetir contraseña",
    "saving": "Guardando…",
    "save": "Guardar contraseña",
    "missing": "Abre el enlace que recibiste por correo para definir tu contraseña."
  }
} as const;

export const Route = createFileRoute("/cliente/definir-senha")({
  head: () => ({
    meta: [
      { title: "Definir senha — Minha Área | Grupo LDR Essence" },
      { name: "description", content: "Defina a senha de acesso à sua Minha Área." },
      { property: "og:title", content: "Definir senha — Minha Área" },
      { property: "og:description", content: "Crie sua senha de acesso com segurança." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SetPasswordPage,
});

function safePurchaseTarget(value: string | null) {
  const allowed = new Set([
    "/cliente", "/cliente/biblioteca", "/cliente/treinamentos", "/cliente/mentoria",
    "/empresa", "/funcionario", "/painel-profissional",
  ]);
  return value && allowed.has(value) ? value : "/cliente";
}

function SetPasswordPage() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const isRecovery = window.location.hash.includes("type=recovery");
    supabase.auth.getSession().then(({ data }) => setReady(isRecovery || Boolean(data.session)));
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (password.length < 8) {
      toast.error(t.short);
      return;
    }
    if (password !== confirm) {
      toast.error(t.mismatch);
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      toast.error(t.failed);
      return;
    }
    toast.success(t.done);
    const target = new URL(
      safePurchaseTarget(new URLSearchParams(window.location.search).get("next")),
      window.location.origin,
    );
    target.searchParams.set("lang", locale);
    window.location.replace(target.toString());
  }

  return (
    <ClientAuthShell title={t.title} subtitle={t.subtitle}>
      {ready ? (
        <form onSubmit={handleSubmit}>
          <label className="s8-label" htmlFor="password">
            {t.password}
          </label>
          <input
            id="password"
            type="password"
            required
            autoComplete="new-password"
            className="s8-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label className="s8-label" htmlFor="confirm">
            {t.confirm}
          </label>
          <input
            id="confirm"
            type="password"
            required
            autoComplete="new-password"
            className="s8-field"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          <button
            type="submit"
            disabled={busy}
            className="mt-5 w-full rounded-lg bg-primary px-4 py-3 font-bold text-primary-foreground disabled:opacity-60"
          >
            {busy ? t.saving : t.save}
          </button>
        </form>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t.missing}
        </p>
      )}
    </ClientAuthShell>
  );
}
