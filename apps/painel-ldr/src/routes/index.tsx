import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AcademyUniversityHome } from "@/components/academy-university-home";
import { AcademyEcosystemSection } from "@/components/academy-ecosystem-section";
import { AcademyInstitutionalIntro } from "@/components/academy-institutional-intro";
import { EcosystemJourneyLinks } from "@/components/ecosystem-journey-links";
import { EcosystemServiceShowcase } from "@/components/ecosystem-service-showcase";

import { useI18n } from "@/lib/i18n";

const homeCopy = {
  pt: ["Aprenda de graça. Desenvolva sua carreira ou sua empresa.", "Cursos gratuitos para estudantes e profissionais. Recursos humanos e consultoria para empresas.", "Explorar cursos gratuitos", "Solicitar proposta para minha empresa"],
  en: ["Learn for free. Grow your career or your business.", "Free courses for students and professionals. HR and consulting services for businesses.", "Explore free courses", "Request a business proposal"],
  fr: ["Apprenez gratuitement. Développez votre carrière ou votre entreprise.", "Des cours gratuits pour les étudiants et les professionnels. Des services RH et de conseil aux entreprises.", "Découvrir les cours gratuits", "Demander une proposition commerciale"],
  es: ["Aprende gratis. Impulsa tu carrera o tu empresa.", "Cursos gratuitos para estudiantes y profesionales. Servicios de recursos humanos y consultoría para empresas.", "Explorar cursos gratuitos", "Solicitar una propuesta para mi empresa"],
} as const;

const businessCopy = {
  pt: {
    ecosystem: "Ecossistema LDR",
    mapTitle: "Acesse o mapa central e o LDR PASS.",
    mapIntro: "A Academy agora referencia as entradas principais: Biblioteca, Rede Acadêmica, LDR PASS, Clínica Social, LDR RH & Estratégia e Human Room.",
    map: "Mapa do ecossistema",
    find: "Encontrar serviços",
    business: "LDR RH & Estratégia · Soluções empresariais",
    businessTitle: "Consultoria, tecnologia e pessoas para desenvolver o seu negócio.",
    businessIntro: "Conheça as soluções empresariais e solicite uma proposta adequada às necessidades da sua organização.",
    request: "Solicitar proposta empresarial",
    explore: "Conhecer o ecossistema",
    services: "Serviços para empresas",
    requestCard: "Solicitar proposta →",
    terms: "O pedido de proposta é gratuito. O preço é apresentado antes de qualquer pagamento. Acompanhe a proposta na Minha Área.",
    onboarding: "Integração de novos colaboradores",
    offers: [
      ["Recrutamento e seleção", "Recrutamento e seleção", "Definição do perfil, triagem e seleção de candidatos."],
      ["Integração de novos colaboradores", "Integração de novos colaboradores", "Plano de acolhimento, responsabilidades e acompanhamento inicial."],
      ["Consultoria estratégica", "Consultoria estratégica", "Diagnóstico, processos e planeamento empresarial."],
      ["Consultoria de recursos humanos", "Consultoria de recursos humanos", "Estruturação de políticas, gestão de pessoas e desenvolvimento de talentos."],
      ["Tecnologia, IA e automação", "Tecnologia, IA e automação", "Soluções digitais e automatização de processos."],
      ["Formação empresarial", "Formação empresarial", "Capacitação e desenvolvimento de equipas."],
      ["Mentoria profissional", "Mentoria profissional", "Acompanhamento de profissionais e empreendedores."],
      ["Bem-estar organizacional", "Bem-estar organizacional", "Iniciativas de desenvolvimento humano no trabalho."],
    ],
  },
  en: {
    ecosystem: "LDR Ecosystem",
    mapTitle: "Explore the ecosystem map and LDR PASS.",
    mapIntro: "Find the Library, Academic Network, LDR PASS, Social Clinic, LDR HR & Strategy and Human Room.",
    map: "Ecosystem map",
    find: "Find services",
    business: "LDR HR & Strategy · Business solutions",
    businessTitle: "Consulting, technology and people to grow your business.",
    businessIntro: "Explore our business services and request a proposal tailored to your organization.",
    request: "Request a business proposal",
    explore: "Explore the ecosystem",
    services: "Business services",
    requestCard: "Request a proposal →",
    terms: "Requesting a proposal is free. We present the price before any payment. Track your proposal in My Account.",
    onboarding: "Employee onboarding",
    offers: [
      ["Recrutamento e seleção", "Recruitment and selection", "Role definition, screening and candidate selection."],
      ["Integração de novos colaboradores", "Employee onboarding", "Welcome plan, responsibilities and initial follow-up."],
      ["Consultoria estratégica", "Strategic consulting", "Business assessment, processes and planning."],
      ["Consultoria de recursos humanos", "HR consulting", "HR policies, people management and talent development."],
      ["Tecnologia, IA e automação", "Technology, AI and automation", "Digital solutions and process automation."],
      ["Formação empresarial", "Corporate training", "Team training and development."],
      ["Mentoria profissional", "Professional mentoring", "Support for professionals and entrepreneurs."],
      ["Bem-estar organizacional", "Workplace well-being", "People development initiatives at work."],
    ],
  },
  fr: {
    ecosystem: "Écosystème LDR",
    mapTitle: "Explorez la carte de l’écosystème et le LDR PASS.",
    mapIntro: "Retrouvez la Bibliothèque, le Réseau académique, le LDR PASS, la Clinique sociale, LDR RH & Stratégie et Human Room.",
    map: "Carte de l’écosystème",
    find: "Trouver des services",
    business: "LDR RH & Stratégie · Solutions pour entreprises",
    businessTitle: "Conseil, technologie et gestion des équipes pour développer votre entreprise.",
    businessIntro: "Découvrez nos services aux entreprises et demandez une proposition adaptée à votre organisation.",
    request: "Demander une proposition commerciale",
    explore: "Découvrir l’écosystème",
    services: "Services aux entreprises",
    requestCard: "Demander une proposition →",
    terms: "La demande de proposition est gratuite. Le prix est indiqué avant tout paiement. Suivez votre proposition dans votre espace.",
    onboarding: "Intégration des collaborateurs",
    offers: [
      ["Recrutamento e seleção", "Recrutement et sélection", "Définition du profil, présélection et sélection des candidats."],
      ["Integração de novos colaboradores", "Intégration des collaborateurs", "Plan d’accueil, responsabilités et suivi initial."],
      ["Consultoria estratégica", "Conseil stratégique", "Diagnostic, processus et planification d’entreprise."],
      ["Consultoria de recursos humanos", "Conseil RH", "Politiques RH, gestion des équipes et développement des talents."],
      ["Tecnologia, IA e automação", "Technologie, IA et automatisation", "Solutions numériques et automatisation des processus."],
      ["Formação empresarial", "Formation en entreprise", "Formation et développement des équipes."],
      ["Mentoria profissional", "Mentorat professionnel", "Accompagnement des professionnels et des entrepreneurs."],
      ["Bem-estar organizacional", "Bien-être au travail", "Initiatives de développement humain au travail."],
    ],
  },
  es: {
    ecosystem: "Ecosistema LDR",
    mapTitle: "Explora el mapa del ecosistema y LDR PASS.",
    mapIntro: "Encuentra la Biblioteca, la Red Académica, LDR PASS, la Clínica Social, LDR RR. HH. y Estrategia y Human Room.",
    map: "Mapa del ecosistema",
    find: "Encontrar servicios",
    business: "LDR RR. HH. y Estrategia · Soluciones empresariales",
    businessTitle: "Consultoría, tecnología y personas para impulsar tu negocio.",
    businessIntro: "Explora nuestros servicios empresariales y solicita una propuesta adaptada a tu organización.",
    request: "Solicitar una propuesta empresarial",
    explore: "Conocer el ecosistema",
    services: "Servicios para empresas",
    requestCard: "Solicitar propuesta →",
    terms: "Solicitar una propuesta es gratis. El precio se indica antes de cualquier pago. Consulta la propuesta en Mi cuenta.",
    onboarding: "Integración de nuevos empleados",
    offers: [
      ["Recrutamento e seleção", "Reclutamiento y selección", "Definición del perfil, evaluación y selección de candidatos."],
      ["Integração de novos colaboradores", "Integración de nuevos empleados", "Plan de acogida, responsabilidades y seguimiento inicial."],
      ["Consultoria estratégica", "Consultoría estratégica", "Diagnóstico, procesos y planificación empresarial."],
      ["Consultoria de recursos humanos", "Consultoría de recursos humanos", "Políticas de RR. HH., gestión de personas y desarrollo del talento."],
      ["Tecnologia, IA e automação", "Tecnología, IA y automatización", "Soluciones digitales y automatización de procesos."],
      ["Formação empresarial", "Formación empresarial", "Capacitación y desarrollo de equipos."],
      ["Mentoria profissional", "Mentoría profesional", "Acompañamiento a profesionales y emprendedores."],
      ["Bem-estar organizacional", "Bienestar laboral", "Iniciativas de desarrollo humano en el trabajo."],
    ],
  },
} as const;

type HomeSearch = { area?: "academy" | "business" };
export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): HomeSearch => search["area"] === "academy" ? { area: "academy" } : search["area"] === "business" ? { area: "business" } : {},
  head: ({ match }) => ({
    meta: [
      { title: match.search.area === "academy" ? "LDR Academy | Conhecimento, Educação e Comunidade Acadêmica" : "Ecossistema LDR | Consultoria, Pessoas e Tecnologia" },
      { name: "description", content: match.search.area === "academy" ? "Conhecimento, educação, biblioteca, comunidade acadêmica, cursos, formações e desenvolvimento profissional conectados no ecossistema LDR Academy." : "Consultoria estratégica, recursos humanos, tecnologia, IA, formação, mentoria e bem-estar para desenvolver pessoas e empresas." },
      { property: "og:title", content: match.search.area === "academy" ? "LDR Academy | Conhecimento que conecta" : "Ecossistema LDR | Consultoria, Pessoas e Tecnologia" },
      { property: "og:description", content: "Um ecossistema acadêmico para aprender, compartilhar conhecimento, desenvolver competências e construir novas oportunidades." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PublicHome,
});

function PublicHome() {
  const { area } = Route.useSearch();
  const { locale } = useI18n();
  const [title, description, courses, proposal] = homeCopy[locale];
  const business = businessCopy[locale];
  useEffect(() => {
    if (typeof window !== "undefined" && /^portal\.ldrrhestrategia\.com$/i.test(window.location.hostname)) {
      window.location.replace("/cliente/login");
    }
  }, []);

  return <>
    {!area && (
      <section aria-labelledby="international-ecosystem-sign" className="bg-[#071426] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-6xl rounded-xl border border-[#d6ad63] bg-[#071426] p-1.5 text-center shadow-2xl sm:p-2.5">
          <div className="rounded-lg border border-[#d6ad63]/55 bg-[linear-gradient(145deg,#1c3657,#071426_70%)] px-3 py-9 sm:px-8 sm:py-14">
            <p className="mb-4 text-xs font-bold tracking-[.28em] text-[#f5e6cc]">LDR</p>
            <h1 id="international-ecosystem-sign" className="font-serif text-3xl font-bold leading-tight text-[#efd293]! sm:text-5xl">
              {title}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[#f5e6cc]">{description}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="#cursos" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#efd293] px-6 py-3 text-sm font-black text-[#071426] hover:bg-[#fff0cc]">{courses}</a>
              <Link to="/empresas/proposta" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#efd293] px-6 py-3 text-sm font-bold text-[#efd293] hover:bg-white/10">{proposal}</Link>
            </div>
          </div>
        </div>
      </section>
    )}
    {!area && <EcosystemJourneyLinks />}
    <section className="bg-[#071426] px-5 py-8 text-white">
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[1fr_auto_auto_auto] md:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[.2em] text-[#f4c76b]">{business.ecosystem}</p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-white!">{business.mapTitle}</h2>
          <p className="mt-1 text-sm text-white/70">{business.mapIntro}</p>
        </div>
        <Link to="/ecossistema" className="inline-flex w-auto items-center justify-center rounded-full bg-[#f4c76b] px-4 py-2 text-center text-[11px] font-black uppercase tracking-[.10em] text-[#1f1303]">{business.map}</Link>
        <Link to="/feira360" className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#f4c76b]/70 px-4 py-2 text-sm font-bold text-[#f4c76b]">{business.find}</Link>
        <Link to="/ldr-pass" className="inline-flex w-auto items-center justify-center rounded-full border border-white/20 px-4 py-2 text-center text-[11px] font-black uppercase tracking-[.10em] text-white hover:bg-white/10">LDR PASS</Link>
      </div>
    </section>
    {area !== "academy" && <section aria-labelledby="ldr-business-title" className="bg-[#0b1f3a] px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f4c76b]">{business.business}</p>
        <h1 id="ldr-business-title" className="mt-3 max-w-3xl font-serif text-3xl font-bold leading-tight text-white! md:text-5xl">{business.businessTitle}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base">{business.businessIntro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/empresas/proposta" className="rounded-full bg-[#f4c76b] px-6 py-3 text-sm font-bold text-[#1f1303]">{business.request}</Link>
          <Link to="/ecossistema" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white">{business.explore}</Link>
          <Link to="/empresas/integracao-colaboradores" className="rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white">{business.onboarding}</Link>
        </div>
        <h2 className="mt-10 text-xl font-bold text-white!">{business.services}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {business.offers.map(([solution, name, description]) => (
            <article key={solution} className="rounded-2xl border border-white/15 bg-white/5 p-5">
              <h3 className="font-bold text-white!">{name}</h3>
              <p className="mt-2 text-sm text-white/75">{description}</p>
              <Link to="/empresas/proposta" search={{ solution }} className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-[#f4c76b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{business.requestCard}</Link>
            </article>
          ))}
        </div>
        <p className="mt-5 text-xs text-white/70">{business.terms}</p>
      </div>
    </section>}
    <AcademyInstitutionalIntro />
    <EcosystemServiceShowcase compact />
    <AcademyEcosystemSection />
    <div className="academy-integrated-legacy">
      <AcademyUniversityHome />
    </div>
    <style>{`
      /* The institutional experience is now the single public introduction.
         Keep the mature catalogue functionality, but remove duplicated legacy promo surfaces. */
      .academy-integrated-legacy > main > section:first-child {
        display: none;
      }
      .academy-integrated-legacy > main > section:nth-of-type(3) {
        display: none;
      }
      .academy-integrated-legacy > main > section:nth-of-type(2) {
        border-top: 1px solid rgb(214 173 99 / 0.2);
      }
    `}</style>
  </>;
}
