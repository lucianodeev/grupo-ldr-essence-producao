import { Link, createFileRoute } from "@tanstack/react-router";
import { EnterprisePage } from "@/components/enterprise-page";
import { useI18n } from "@/lib/i18n";

export const Route=createFileRoute("/empresas/ldr-one")({head:()=>({meta:[{title:"LDR ONE para empresas | Ecossistema LDR"}],links:[{rel:"canonical",href:"https://ldrecossistema.online/empresas/ldr-one"}]}),component:Page});

const COPY = {
  "pt": {
    "title": "LDR ONE para empresas",
    "intro": "Acesso e benefícios corporativos integrados ao Ecossistema LDR.",
    "benefits": "Benefícios para equipes",
    "benefitsBody": "A composição dos benefícios, os conteúdos incluídos e a elegibilidade dependem do plano contratado.",
    "plans": "Consultar planos empresariais",
    "academy": "Integração com a Academy",
    "academyBody": "Explore formações e conteúdos digitais. As condições de acesso seguem os contratos e as regras vigentes.",
    "training": "Conhecer a formação empresarial",
    "proposal": "Solicitar proposta institucional"
  },
  "en": {
    "title": "LDR ONE for businesses",
    "intro": "Corporate access and benefits within the LDR ecosystem.",
    "benefits": "Team benefits",
    "benefitsBody": "Benefits, included content and eligibility depend on your plan.",
    "plans": "View business plans",
    "academy": "Academy integration",
    "academyBody": "Explore training and digital content. Access follows the applicable terms and agreements.",
    "training": "Explore corporate training",
    "proposal": "Request an institutional proposal"
  },
  "fr": {
    "title": "LDR ONE pour les entreprises",
    "intro": "Accès et avantages pour les équipes dans l’écosystème LDR.",
    "benefits": "Avantages pour les équipes",
    "benefitsBody": "Les avantages, les contenus inclus et l’éligibilité dépendent de la formule choisie.",
    "plans": "Consulter les offres entreprises",
    "academy": "Intégration à l’Academy",
    "academyBody": "Explorez les formations et les contenus numériques. L’accès suit les contrats et les conditions applicables.",
    "training": "Découvrir la formation en entreprise",
    "proposal": "Demander une proposition institutionnelle"
  },
  "es": {
    "title": "LDR ONE para empresas",
    "intro": "Acceso y beneficios corporativos integrados en el ecosistema LDR.",
    "benefits": "Beneficios para equipos",
    "benefitsBody": "Los beneficios, los contenidos incluidos y los requisitos dependen del plan contratado.",
    "plans": "Consultar planes empresariales",
    "academy": "Integración con la Academy",
    "academyBody": "Explora formaciones y contenidos digitales. El acceso se rige por los contratos y las condiciones vigentes.",
    "training": "Conocer la formación empresarial",
    "proposal": "Solicitar una propuesta institucional"
  }
} as const;

function Page() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const search = { solution: "LDR ONE" } as const;

  return (
    <EnterprisePage title={t.title} intro={t.intro} proposalSearch={search}>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border bg-card p-6">
          <h2 className="font-serif text-2xl font-bold">{t.benefits}</h2>
          <p className="mt-3 leading-7 text-muted-foreground">{t.benefitsBody}</p>
          <Link to="/planos-empresas" className="mt-5 inline-flex min-h-11 items-center font-bold underline">{t.plans}</Link>
        </article>
        <article className="rounded-2xl border bg-card p-6">
          <h2 className="font-serif text-2xl font-bold">{t.academy}</h2>
          <p className="mt-3 leading-7 text-muted-foreground">{t.academyBody}</p>
          <Link to="/empresas/academy" className="mt-5 inline-flex min-h-11 items-center font-bold underline">{t.training}</Link>
        </article>
      </div>
      <Link to="/empresas/proposta" search={search} className="ldr-home-button ldr-home-button-primary mt-8">{t.proposal}</Link>
    </EnterprisePage>
  );
}
