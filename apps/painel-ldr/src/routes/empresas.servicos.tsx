import { Link, createFileRoute } from "@tanstack/react-router";
import { EnterprisePage } from "@/components/enterprise-page";
import { useI18n } from "@/lib/i18n";
import type { COMMERCIAL_SOLUTIONS } from "@/lib/commercial-request";

export const Route=createFileRoute("/empresas/servicos")({head:()=>({meta:[{title:"RH & Estratégia | Serviços empresariais LDR"}],links:[{rel:"canonical",href:"https://ldrecossistema.online/empresas/servicos"}]}),component:Services});

const solutions = [
  "Integração de novos colaboradores",
  "Recrutamento e seleção",
  "Consultoria de recursos humanos",
  "Desenvolvimento de talentos",
  "Gestão de pessoas",
  "Formação empresarial",
  "Empregabilidade e carreira",
  "Bem-estar organizacional",
  "Soluções personalizadas"
] as const satisfies readonly (typeof COMMERCIAL_SOLUTIONS)[number][];

const COPY = {
  "pt": {
    "title": "RH & Estratégia para a sua organização.",
    "intro": "Serviços de recursos humanos, formação e desenvolvimento de pessoas. Cada proposta define o âmbito, os responsáveis, os prazos e as condições de contratação.",
    "checklist": "Conhecer o programa e o checklist gratuito",
    "proposal": "Solicitar proposta",
    "network": "Conhecer a rede de profissionais",
    "services": [
      [
        "Integração de novos colaboradores",
        "Organize os primeiros 30 dias com um plano de acolhimento, responsabilidades claras e pontos de acompanhamento."
      ],
      [
        "Recrutamento e seleção",
        "Definição do perfil, organização das etapas e avaliação de candidaturas de acordo com o âmbito contratado."
      ],
      [
        "Consultoria de recursos humanos",
        "Diagnóstico e melhoria de processos de RH, com prioridades e acompanhamento definidos em proposta."
      ],
      [
        "Desenvolvimento de talentos",
        "Percursos de desenvolvimento e competências ajustados às necessidades da equipa."
      ],
      [
        "Gestão de pessoas",
        "Apoio à organização de responsabilidades, comunicação e práticas de gestão."
      ],
      [
        "Formação empresarial",
        "Conteúdos e percursos da LDR Academy, sujeitos ao catálogo e às condições de acesso vigentes."
      ],
      [
        "Empregabilidade e carreira",
        "Preparação para o mercado, desenvolvimento profissional e articulação com a Rede Acadêmica."
      ],
      [
        "Bem-estar organizacional",
        "Programas de qualidade de vida e desenvolvimento humano, respeitando as qualificações e o âmbito de cada profissional."
      ],
      [
        "Soluções personalizadas",
        "Análise de necessidades e proposta de serviços para empresas e instituições."
      ]
    ],
    "privacy": [
      "Bem-estar com privacidade",
      "A participação de profissionais depende de consentimento e disponibilidade. Dados clínicos individuais não são partilhados com empregadores. Serviços de saúde dependem das habilitações e regras aplicáveis a cada profissional."
    ]
  },
  "en": {
    "title": "HR and strategy for your organization",
    "intro": "Human resources, training and people development services. Each proposal sets out the scope, responsibilities, timeline and terms.",
    "checklist": "Explore the programme and free checklist",
    "proposal": "Request a proposal",
    "network": "Explore the professional network",
    "services": [
      [
        "Employee onboarding",
        "Plan the first 30 days with an onboarding schedule, clear responsibilities and check-ins."
      ],
      [
        "Recruitment and selection",
        "Define the role, organize each stage and assess applications within the agreed scope."
      ],
      [
        "HR consulting",
        "Review and improve HR processes with agreed priorities and follow-up."
      ],
      [
        "Talent development",
        "Build development and skills pathways around your team’s needs."
      ],
      [
        "People management",
        "Clarify roles, strengthen communication and improve management practices."
      ],
      [
        "Corporate training",
        "Explore LDR Academy courses and learning pathways under the current access terms."
      ],
      [
        "Employability and careers",
        "Develop job readiness and professional skills in collaboration with the Academic Network."
      ],
      [
        "Workplace wellbeing",
        "Support quality of life and personal development within each professional’s qualifications and scope."
      ],
      [
        "Tailored solutions",
        "Review your needs and scope a service proposal for your organization."
      ]
    ],
    "privacy": [
      "Wellbeing and privacy",
      "Participation depends on consent and availability. Employers do not receive individual clinical data. Health services depend on each professional’s qualifications and applicable rules."
    ]
  },
  "fr": {
    "title": "RH et stratégie pour votre organisation",
    "intro": "Ressources humaines, formation et développement des équipes. Chaque proposition précise le périmètre, les responsabilités, les délais et les conditions.",
    "checklist": "Découvrir le programme et la liste gratuite",
    "proposal": "Demander une proposition",
    "network": "Découvrir le réseau de professionnels",
    "services": [
      [
        "Intégration des collaborateurs",
        "Organisez les 30 premiers jours avec un plan d’accueil, des responsabilités claires et des points de suivi."
      ],
      [
        "Recrutement et sélection",
        "Définissez le profil, organisez les étapes et évaluez les candidatures selon le périmètre convenu."
      ],
      [
        "Conseil RH",
        "Analysez et améliorez vos processus RH avec des priorités et un suivi convenus."
      ],
      [
        "Développement des talents",
        "Construisez des parcours de développement adaptés aux besoins de votre équipe."
      ],
      [
        "Gestion des équipes",
        "Clarifiez les responsabilités, améliorez la communication et structurez les pratiques de gestion."
      ],
      [
        "Formation en entreprise",
        "Découvrez les formations de LDR Academy selon le catalogue et les conditions d’accès en vigueur."
      ],
      [
        "Employabilité et carrière",
        "Préparez l’entrée sur le marché du travail et développez les compétences avec le Réseau académique."
      ],
      [
        "Bien-être au travail",
        "Soutenez la qualité de vie et le développement personnel dans le cadre des qualifications de chaque intervenant."
      ],
      [
        "Solutions sur mesure",
        "Analysez vos besoins et définissez une proposition de services pour votre organisation."
      ]
    ],
    "privacy": [
      "Bien-être et confidentialité",
      "La participation dépend du consentement et des disponibilités. Les employeurs n’ont pas accès aux données cliniques individuelles. Les prestations de santé dépendent des qualifications et des règles applicables."
    ]
  },
  "es": {
    "title": "RR. HH. y estrategia para tu organización",
    "intro": "Recursos humanos, formación y desarrollo de personas. Cada propuesta detalla el alcance, las responsabilidades, los plazos y las condiciones.",
    "checklist": "Ver el programa y la lista gratuita",
    "proposal": "Solicitar propuesta",
    "network": "Conocer la red de profesionales",
    "services": [
      [
        "Integración de nuevos empleados",
        "Organiza los primeros 30 días con un plan de acogida, responsabilidades claras y puntos de seguimiento."
      ],
      [
        "Reclutamiento y selección",
        "Define el perfil, organiza las etapas y evalúa las candidaturas según el alcance acordado."
      ],
      [
        "Consultoría de recursos humanos",
        "Analiza y mejora tus procesos de RR. HH. con prioridades y seguimiento acordados."
      ],
      [
        "Desarrollo del talento",
        "Crea itinerarios de desarrollo y competencias adaptados a tu equipo."
      ],
      [
        "Gestión de personas",
        "Aclara responsabilidades y mejora la comunicación y las prácticas de gestión."
      ],
      [
        "Formación empresarial",
        "Explora las formaciones de LDR Academy según el catálogo y las condiciones vigentes."
      ],
      [
        "Empleabilidad y carrera",
        "Impulsa la preparación laboral y el desarrollo profesional en colaboración con la Red Académica."
      ],
      [
        "Bienestar organizacional",
        "Promueve la calidad de vida y el desarrollo personal dentro de las competencias de cada profesional."
      ],
      [
        "Soluciones personalizadas",
        "Analiza tus necesidades y define una propuesta de servicios para tu organización."
      ]
    ],
    "privacy": [
      "Bienestar y privacidad",
      "La participación depende del consentimiento y la disponibilidad. Los empleadores no reciben datos clínicos individuales. Los servicios sanitarios dependen de la cualificación profesional y de las normas aplicables."
    ]
  }
} as const;

function Services() {
  const { locale } = useI18n();
  const t = COPY[locale];

  return (
    <EnterprisePage title={t.title} intro={t.intro}>
      <div className="grid gap-5 md:grid-cols-2">
        {solutions.map((solution, index) => {
          const service = t.services[index];
          if (!service) return null;
          const [title, description] = service;
          return (
            <article key={solution} className="rounded-2xl border bg-card p-6">
              <h2 className="font-serif text-2xl font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
              {solution === "Integração de novos colaboradores" ? (
                <Link to="/empresas/integracao-colaboradores" className="mt-5 inline-flex min-h-11 items-center font-bold underline">{t.checklist}</Link>
              ) : (
                <Link to="/empresas/proposta" search={{ solution }} aria-label={`${t.proposal} · ${title}`} className="mt-5 inline-flex min-h-11 items-center font-bold underline">{t.proposal}</Link>
              )}
            </article>
          );
        })}
      </div>
      <aside className="mt-8 rounded-2xl border bg-accent p-6">
        <h2 className="text-xl font-bold">{t.privacy[0]}</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{t.privacy[1]}</p>
        <Link to="/profissionais" className="mt-4 inline-flex min-h-11 items-center font-bold underline">{t.network}</Link>
      </aside>
    </EnterprisePage>
  );
}
