import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { LanguageSelect, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/imprensa")({
  component: ImprensaLayout,
});

const COPY = {
  pt: { home: "Início da Imprensa", sources: "Fontes", journalists: "Jornalistas", press: "Sala de Imprensa", ecosystem: "Ecossistema" },
  en: { home: "Press home", sources: "Sources", journalists: "Journalists", press: "Press room", ecosystem: "Ecosystem" },
  fr: { home: "Accueil presse", sources: "Sources", journalists: "Journalistes", press: "Espace presse", ecosystem: "Écosystème" },
  es: { home: "Inicio de prensa", sources: "Fuentes", journalists: "Periodistas", press: "Sala de prensa", ecosystem: "Ecosistema" },
} as const;

function ImprensaLayout() {
  const { locale } = useI18n();
  const t = COPY[locale];

  return (
    <>
      <header className="border-b bg-card">
        <nav aria-label="LDR Imprensa" className="ldr-home-wrap ldr-home-nav">
          <Link to="/imprensa" className="mr-auto inline-flex min-h-11 items-center gap-2 font-bold">{t.home}</Link>
          <Link to="/imprensa/fontes" className="inline-flex min-h-11 items-center font-semibold">{t.sources}</Link>
          <Link to="/imprensa/jornalistas" className="inline-flex min-h-11 items-center font-semibold">{t.journalists}</Link>
          <Link to="/imprensa/sala-de-imprensa" className="inline-flex min-h-11 items-center font-semibold">{t.press}</Link>
          <Link to="/ecossistema" className="inline-flex min-h-11 items-center font-semibold">{t.ecosystem}</Link>
          <LanguageSelect className="ldr-home-controls" />
        </nav>
      </header>
      <Outlet />
    </>
  );
}
