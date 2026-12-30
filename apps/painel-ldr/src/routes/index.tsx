import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { AcademyUniversityHome } from "@/components/academy-university-home";
import { AcademyEcosystemSection } from "@/components/academy-ecosystem-section";
import { AcademyInstitutionalIntro } from "@/components/academy-institutional-intro";
import { ArrowDownRight, ArrowUpRight, BookOpen, BriefcaseBusiness, Building2 } from "lucide-react";
import { EcosystemServiceShowcase } from "@/components/ecosystem-service-showcase";

import { LanguageSelect, useI18n } from "@/lib/i18n";

const homeCopy = {
  pt: ["Aprenda de graça. Desenvolva sua carreira ou sua empresa.", "Cursos gratuitos para estudantes e profissionais. Recursos humanos e consultoria para empresas.", "Explorar cursos gratuitos", "Solicitar proposta para minha empresa"],
  en: ["Learn for free. Grow your career or your business.", "Free courses for students and professionals. HR and consulting services for businesses.", "Explore free courses", "Request a business proposal"],
  fr: ["Apprenez gratuitement. Développez votre carrière ou votre entreprise.", "Des cours gratuits pour les étudiants et les professionnels. Des services RH et de conseil aux entreprises.", "Découvrir les cours gratuits", "Demander une proposition commerciale"],
  es: ["Aprende gratis. Impulsa tu carrera o tu empresa.", "Cursos gratuitos para estudiantes y profesionales. Servicios de recursos humanos y consultoría para empresas.", "Explorar cursos gratuitos", "Solicitar una propuesta para mi empresa"],
} as const;

const navigationCopy = {
  pt: { home: "Início", nav: "Navegação do ecossistema", account: "Minha área", career: "Carreira", business: "Empresas", ecosystem: "Ecossistema", paths: "O que você quer fazer hoje?", study: "Estudar", studyText: "Encontre cursos e formações gratuitas.", work: "Buscar oportunidades", workText: "Veja vagas e desenvolva sua carreira.", hire: "Contratar serviços", hireText: "Conheça nossas soluções de RH e consultoria." },
  en: { home: "Home", nav: "Ecosystem navigation", account: "My account", career: "Careers", business: "Business", ecosystem: "Ecosystem", paths: "What would you like to do today?", study: "Learn", studyText: "Explore free courses and training.", work: "Find opportunities", workText: "Browse vacancies and develop your career.", hire: "Hire services", hireText: "Explore our HR and consulting services." },
  fr: { home: "Accueil", nav: "Navigation de l’écosystème", account: "Mon espace", career: "Carrière", business: "Entreprises", ecosystem: "Écosystème", paths: "Que souhaitez-vous faire aujourd’hui ?", study: "Apprendre", studyText: "Trouvez des cours et des formations gratuits.", work: "Trouver des opportunités", workText: "Consultez les offres et développez votre carrière.", hire: "Faire appel à nos services", hireText: "Découvrez nos services RH et de conseil." },
  es: { home: "Inicio", nav: "Navegación del ecosistema", account: "Mi cuenta", career: "Carrera", business: "Empresas", ecosystem: "Ecosistema", paths: "¿Qué quieres hacer hoy?", study: "Estudiar", studyText: "Encuentra cursos y formaciones gratuitas.", work: "Buscar oportunidades", workText: "Consulta vacantes e impulsa tu carrera.", hire: "Contratar servicios", hireText: "Conoce nuestras soluciones de RR. HH. y consultoría." },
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
  const nav = navigationCopy[locale];
  const BusinessTitle = area === "business" ? "h1" : "h2";
  useEffect(() => {
    if (typeof window !== "undefined" && /^portal\.ldrrhestrategia\.com$/i.test(window.location.hostname)) {
      window.location.replace("/cliente/login");
    }
  }, []);

  return <div className="ldr-home">
    <header className="ldr-home-header">
      <div className="ldr-home-wrap ldr-home-nav">
        <Link to="/" className="ldr-home-brand" aria-label={nav.home}>LDR<span>.</span></Link>
        <nav aria-label={nav.nav}>
          <a href="#cursos">Academy</a>
          <Link to="/carreira">{nav.career}</Link>
          <Link to="/empresas">{nav.business}</Link>
          <Link to="/ecossistema">{nav.ecosystem}</Link>
        </nav>
        <div className="ldr-home-controls">
          <LanguageSelect />
          <Link to="/cliente/login" className="ldr-account-link">{nav.account}<ArrowUpRight aria-hidden="true" size={15} /></Link>
        </div>
      </div>
    </header>
    <main>
    {!area && <>
      <section className="ldr-home-hero" aria-labelledby="international-ecosystem-sign">
        <div className="ldr-home-wrap ldr-hero-grid">
          <div className="ldr-hero-copy">
            <h1 id="international-ecosystem-sign">{title}</h1>
            <p>{description}</p>
            <div className="ldr-hero-actions">
              <a href="#cursos" className="ldr-home-button ldr-home-button-primary">{courses}<ArrowDownRight aria-hidden="true" size={19} /></a>
              <Link to="/empresas/proposta" className="ldr-home-button">{proposal}<ArrowUpRight aria-hidden="true" size={19} /></Link>
            </div>
          </div>
          <div className="ldr-hero-visual" aria-hidden="true">
            <img src="/ldr/academy-redesign-hero.webp" alt="" width="1000" height="750" fetchPriority="high" />
          </div>
        </div>
      </section>
      <section className="ldr-home-wrap ldr-home-paths" aria-labelledby="ldr-home-paths-title">
        <h2 id="ldr-home-paths-title">{nav.paths}</h2>
        <div className="ldr-home-path-grid">
          {([
            ["#cursos", nav.study, nav.studyText, BookOpen],
            ["/carreira", nav.work, nav.workText, BriefcaseBusiness],
            ["/empresas", nav.hire, nav.hireText, Building2],
          ] as const).map(([href, label, detail, Icon]) => (
            <a key={href} href={href} className="ldr-home-path">
              <Icon size={22} aria-hidden="true" />
              <div><h3>{label}</h3><p>{detail}</p></div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
    </>}
    {area !== "academy" && <section aria-labelledby="ldr-business-title" className="ldr-home-business px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-[#f4c76b]">{business.business}</p>
        <BusinessTitle id="ldr-business-title" className="mt-3 max-w-3xl font-serif text-3xl font-bold leading-tight text-white! md:text-5xl">{business.businessTitle}</BusinessTitle>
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
    {area === "academy" && <AcademyInstitutionalIntro />}
    {area !== "academy" && <EcosystemServiceShowcase compact />}
    {area === "academy" && <AcademyEcosystemSection />}
    <div className="academy-integrated-legacy">
      <AcademyUniversityHome />
    </div>
    </main>
    <footer className="ldr-home-wrap ldr-home-footer">
      <Link to="/ecossistema">{business.map}</Link>
      <Link to="/feira360">{business.find}</Link>
      <Link to="/ldr-pass">LDR PASS</Link>
    </footer>
  </div>;
}
