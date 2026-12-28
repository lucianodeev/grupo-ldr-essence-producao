import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BriefcaseBusiness, GraduationCap, UsersRound } from "lucide-react";
import { EnterprisePage } from "@/components/enterprise-page";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/empresas/")({
  head: () => ({
    meta: [
      { title: "Central Empresas LDR | RH, recrutamento e formação" },
      { name: "description", content: "Soluções empresariais LDR em recursos humanos, recrutamento, formação e desenvolvimento de equipas." },
    ],
    links: [{ rel: "canonical", href: "https://ldrecossistema.online/empresas" }],
  }),
  component: CentralEmpresas,
});

const offers = [
  { href: "/empresas/servicos", icon: BriefcaseBusiness },
  { href: "/empresas/proposta", icon: UsersRound, search: { solution: "Recrutamento e seleção" } },
  { href: "/empresas/integracao-colaboradores", icon: UsersRound },
  { href: "/empresas/academy", icon: GraduationCap },
  { href: "/empresas/ldr-one", icon: BriefcaseBusiness },
] as const;

const copy = {
  pt: {
    title: "Pessoas, estratégia e desenvolvimento para a sua empresa.",
    intro: "Encontre apoio para contratar, integrar e desenvolver sua equipe.",
    account: "Área da empresa", heading: "Soluções para empresas", explore: "Conhecer solução",
    offers: [["RH e estratégia", "Organize processos e desenvolva sua equipe."], ["Recrutamento e seleção", "Defina o perfil da vaga e encontre candidatos."], ["Integração de colaboradores", "Prepare a chegada de quem vai entrar na equipe."], ["Formação empresarial", "Desenvolva competências na sua organização."], ["LDR ONE Business", "Conheça os recursos digitais para equipes."]],
  },
  en: {
    title: "People, strategy and development for your business.",
    intro: "Find support to recruit, onboard and develop your team.",
    account: "Company account", heading: "Business services", explore: "Explore this service",
    offers: [["HR and strategy", "Organize processes and develop your team."], ["Recruitment and selection", "Define the role and find candidates."], ["Employee onboarding", "Prepare for your new team members."], ["Corporate training", "Develop skills across your organization."], ["LDR ONE Business", "Explore digital tools for teams."]],
  },
  fr: {
    title: "Ressources humaines, stratégie et développement pour votre entreprise.",
    intro: "Trouvez du soutien pour recruter, intégrer et développer votre équipe.",
    account: "Espace entreprise", heading: "Services aux entreprises", explore: "Découvrir ce service",
    offers: [["RH et stratégie", "Structurez vos processus et développez votre équipe."], ["Recrutement et sélection", "Définissez le poste et trouvez des candidats."], ["Intégration des collaborateurs", "Préparez l’arrivée des nouveaux collaborateurs."], ["Formation en entreprise", "Développez les compétences de votre organisation."], ["LDR ONE Business", "Découvrez les outils numériques pour les équipes."]],
  },
  es: {
    title: "Personas, estrategia y desarrollo para tu empresa.",
    intro: "Encuentra apoyo para contratar, incorporar y desarrollar a tu equipo.",
    account: "Área de empresa", heading: "Servicios para empresas", explore: "Conocer este servicio",
    offers: [["RR. HH. y estrategia", "Organiza procesos y desarrolla a tu equipo."], ["Reclutamiento y selección", "Define el puesto y encuentra candidatos."], ["Integración de empleados", "Prepara la llegada de nuevos miembros."], ["Formación empresarial", "Desarrolla competencias en tu organización."], ["LDR ONE Business", "Explora herramientas digitales para equipos."]],
  },
} as const;

function CentralEmpresas() {
  const { locale } = useI18n();
  const t = copy[locale];
  return (
    <EnterprisePage title={t.title} intro={t.intro}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-extrabold tracking-tight">{t.heading}</h2>
        <Link to="/empresa/login" className="ldr-home-button">{t.account}</Link>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {offers.map(({ href, icon: Icon, ...options }, index) => {
          const [name, description] = t.offers[index]!;
          return (
            <Link key={href} to={href} {...options} className="ldr-home-path">
              <Icon size={22} aria-hidden="true" />
              <div><h3>{name}</h3><p>{description}</p></div>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </EnterprisePage>
  );
}
