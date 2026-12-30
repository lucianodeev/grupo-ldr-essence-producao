import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { COMMERCIAL_SOLUTIONS } from "@/lib/commercial-request";
import { LanguageSelect, useI18n } from "@/lib/i18n";

type ProposalSearch = {
  solution?: (typeof COMMERCIAL_SOLUTIONS)[number];
  source?: "integracao-colaboradores";
};

const COPY = {
  pt: { skip: "Ir para o conteúdo", nav: "Central Empresas", services: "Serviços", proposal: "Solicitar proposta", ecosystem: "Conhecer o ecossistema", help: "Atendimento institucional" },
  en: { skip: "Skip to content", nav: "Business centre", services: "Services", proposal: "Request a proposal", ecosystem: "Explore the ecosystem", help: "Institutional support" },
  fr: { skip: "Aller au contenu", nav: "Espace entreprises", services: "Services", proposal: "Demander une proposition", ecosystem: "Découvrir l’écosystème", help: "Assistance institutionnelle" },
  es: { skip: "Ir al contenido", nav: "Centro de empresas", services: "Servicios", proposal: "Solicitar propuesta", ecosystem: "Conocer el ecosistema", help: "Atención institucional" },
} as const;

export function EnterprisePage({
  title, intro, children, proposalSearch,
}: { title: string; intro: string; children: ReactNode; proposalSearch?: ProposalSearch }) {
  const { locale } = useI18n();
  const t = COPY[locale];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <a href="#enterprise-content" className="sr-only focus:not-sr-only focus:block focus:p-4">{t.skip}</a>
      <header className="border-b bg-card">
        <nav aria-label={t.nav} className="ldr-home-wrap ldr-home-nav">
          <Link to="/empresas" className="mr-auto flex min-h-11 items-center gap-3 text-sm font-bold">
            <span className="ldr-home-brand" aria-hidden="true">LDR<span>.</span></span>
            {t.nav}
          </Link>
          <Link to="/empresas/servicos" className="inline-flex min-h-11 items-center font-semibold">{t.services}</Link>
          <Link to="/empresas/academy" className="inline-flex min-h-11 items-center font-semibold">Academy</Link>
          <Link to="/empresas/ldr-one" className="inline-flex min-h-11 items-center font-semibold">LDR ONE</Link>
          <LanguageSelect className="ldr-home-controls" />
          <Link to="/empresas/proposta" {...(proposalSearch ? { search: proposalSearch } : {})} className="ldr-home-button ldr-home-button-primary">{t.proposal}</Link>
        </nav>
      </header>
      <div id="enterprise-content" tabIndex={-1} className="ldr-home-wrap py-10 sm:py-16">
        <div className="rounded-2xl bg-accent px-5 py-8 sm:px-10 sm:py-12">
          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">{intro}</p>
        </div>
        <div className="mt-8">{children}</div>
      </div>
      <footer className="border-t py-6 text-sm text-muted-foreground">
        <div className="ldr-home-wrap flex flex-wrap gap-5">
          <Link to="/ecossistema">{t.ecosystem}</Link>
          <Link to="/falar-com-ecossistema">{t.help}</Link>
          <Link to="/">ldrecossistema.online</Link>
        </div>
      </footer>
    </main>
  );
}
