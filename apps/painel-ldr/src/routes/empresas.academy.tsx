import { Link, createFileRoute } from "@tanstack/react-router";
import { EnterprisePage } from "@/components/enterprise-page";
import { useI18n } from "@/lib/i18n";

export const Route=createFileRoute("/empresas/academy")({head:()=>({meta:[{title:"Academy para empresas e instituições | Ecossistema LDR"}],links:[{rel:"canonical",href:"https://ldrecossistema.online/empresas/academy"}]}),component:Page});

const COPY = {
  "pt": {
    "title": "Academy para empresas e instituições",
    "intro": "Formação complementar, competências e colaboração entre educação e trabalho.",
    "heading": "Aprendizagem ligada à trajetória profissional",
    "topics": [
      "Formação de equipes e desenvolvimento de competências",
      "Projetos educacionais e formação complementar",
      "Empregabilidade estudantil e participação acadêmica"
    ],
    "description": "A Rede Acadêmica conecta estudantes, profissionais e instituições. Propostas de permanência estudantil e empregabilidade dependem de diagnóstico e acordo institucional.",
    "status": "Projetos e parcerias são apresentados conforme seu estado confirmado.",
    "academy": "Explorar a Academy",
    "network": "Acessar a Rede Acadêmica",
    "proposal": "Solicitar proposta institucional"
  },
  "en": {
    "title": "Academy for businesses and institutions",
    "intro": "Complementary training, skills development and collaboration between education and work.",
    "heading": "Learning connected to careers",
    "topics": [
      "Team training and skills development",
      "Education projects and complementary training",
      "Student employability and academic participation"
    ],
    "description": "The Academic Network connects students, professionals and institutions. Student retention and employability proposals depend on an assessment and institutional agreement.",
    "status": "Projects and partnerships are presented according to their confirmed status.",
    "academy": "Explore the Academy",
    "network": "Access the Academic Network",
    "proposal": "Request an institutional proposal"
  },
  "fr": {
    "title": "Academy pour les entreprises et les institutions",
    "intro": "Formation complémentaire, développement des compétences et liens entre les études et le travail.",
    "heading": "Des apprentissages liés au parcours professionnel",
    "topics": [
      "Formation et développement des compétences des équipes",
      "Projets éducatifs et formation complémentaire",
      "Insertion professionnelle des étudiants et participation académique"
    ],
    "description": "Le Réseau académique rapproche les étudiants, les professionnels et les établissements. Les propositions de persévérance étudiante et d’insertion reposent sur un diagnostic et un accord institutionnel.",
    "status": "Les projets et partenariats sont présentés selon leur état confirmé.",
    "academy": "Découvrir l’Academy",
    "network": "Accéder au Réseau académique",
    "proposal": "Demander une proposition institutionnelle"
  },
  "es": {
    "title": "Academy para empresas e instituciones",
    "intro": "Formación complementaria, desarrollo de competencias y colaboración entre la educación y el trabajo.",
    "heading": "Aprendizaje conectado con la carrera profesional",
    "topics": [
      "Formación de equipos y desarrollo de competencias",
      "Proyectos educativos y formación complementaria",
      "Empleabilidad estudiantil y participación académica"
    ],
    "description": "La Red Académica conecta a estudiantes, profesionales e instituciones. Las propuestas de permanencia estudiantil y empleabilidad requieren un diagnóstico y un acuerdo institucional.",
    "status": "Los proyectos y alianzas se presentan según su estado confirmado.",
    "academy": "Explorar la Academy",
    "network": "Acceder a la Red Académica",
    "proposal": "Solicitar una propuesta institucional"
  }
} as const;

function Page() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const search = { solution: "Formação empresarial" } as const;

  return (
    <EnterprisePage title={t.title} intro={t.intro} proposalSearch={search}>

      <h2 className="font-serif text-3xl font-bold">{t.heading}</h2>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {t.topics.map(topic => <li key={topic} className="rounded-2xl border bg-card p-6 font-semibold">{topic}</li>)}
      </ul>
      <p className="mt-6 max-w-3xl leading-8 text-muted-foreground">{t.description}</p>
      <p className="mt-4 text-sm text-muted-foreground">{t.status}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <a href="/#cursos" className="ldr-home-button">{t.academy}</a>
        <Link to="/cliente/rede-academica" className="ldr-home-button">{t.network}</Link>
      </div>
      <Link to="/empresas/proposta" search={search} className="ldr-home-button ldr-home-button-primary mt-8">{t.proposal}</Link>
    </EnterprisePage>
  );
}
