import { Link, createFileRoute } from "@tanstack/react-router";
import { EnterprisePage } from "@/components/enterprise-page";
import { onboardingChecklist, ONBOARDING_SOLUTION, ONBOARDING_SOURCE, onboardingChecklistText } from "@/lib/employee-onboarding";

import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/empresas/integracao-colaboradores")({
  head: () => ({
    meta: [
      { title: "Integração de novos colaboradores | Ecossistema LDR" },
      { name: "description", content: "Organize os primeiros 30 dias de um novo colaborador: plano de acolhimento, manual adaptado, checklist do gestor e acompanhamento. Checklist básico gratuito e proposta personalizada." },
    ],
    links: [{ rel: "canonical", href: "https://ldrecossistema.online/empresas/integracao-colaboradores" }],
  }),
  component: EmployeeOnboarding,
});

const defaultStages = [
  { number: "01", period: "Preparar a chegada", detail: "Antes do primeiro dia", text: "Identificar a função, os intervenientes e os recursos necessários. A empresa valida quem recebe o colaborador e quem resolve cada pendência.", output: "Plano de acolhimento e responsabilidades." },
  { number: "02", period: "Dar contexto e orientação", detail: "Primeiro dia", text: "Apresentar a equipa, os canais de comunicação e as primeiras tarefas. O manual reúne a informação prática que o colaborador precisa de consultar.", output: "Manual de acolhimento adaptado à empresa." },
  { number: "03", period: "Acompanhar a prática", detail: "Primeira semana", text: "Combinar objetivos observáveis e acompanhar as primeiras atividades. O gestor identifica dúvidas, acessos em falta e necessidades de apoio.", output: "Checklist do gestor e pontos de acompanhamento." },
  { number: "04", period: "Rever e dar continuidade", detail: "Até ao dia 30", text: "Rever o percurso com o gestor, recolher feedback e definir o que precisa de continuidade. As decisões ficam registadas com um responsável.", output: "Reunião de encerramento e plano de ações." },
];

const defaultDeliverables = [
  ["Plano dos primeiros 30 dias", "Sequência de ações com marcos, responsáveis e datas ajustados à função e à modalidade de trabalho."],
  ["Manual de acolhimento", "Documento editável com apresentação da empresa, contactos úteis, canais de comunicação e orientações internas validadas pela organização."],
  ["Checklist do gestor", "Instrumento para verificar a preparação, acompanhar tarefas e resolver pendências, com espaço para responsável e prazo."],
  ["Acompanhamento e encerramento", "Pontos de revisão e reunião final para consolidar feedback, decisões e próximos passos. Quantidade, participantes e formato definidos na proposta."],
];

const DETAILS = {
  pt: { stages: defaultStages, deliverables: defaultDeliverables, faq: [
          ["A empresa precisa de ter departamento de RH?", "Não. O trabalho pode ser organizado com o responsável da empresa ou o gestor da equipa. É necessário indicar uma pessoa que valide os materiais e acompanhe a integração."],
          ["O programa serve para trabalho remoto?", "Sim, o plano pode considerar equipas presenciais, remotas ou híbridas. A proposta confirma canais de comunicação, intervenientes e formato das reuniões."],
          ["Qual é o preço e quando começa?", "Não há preço fixo nesta página. O valor e o prazo são definidos após analisar o âmbito. A proposta aprovada apresenta as condições antes do aceite e do pagamento."],
          ["A LDR substitui o gestor ou garante a permanência do colaborador?", "O gestor continua responsável pela orientação e pelas decisões de gestão. O serviço organiza o acolhimento e o acompanhamento; não garante retenção, desempenho ou resultados individuais."],
        ] },

  "en": {
    "stages": [
      {
        "number": "01",
        "period": "Prepare for arrival",
        "detail": "Before day one",
        "text": "Identify the role, the people involved and the resources needed. Confirm who welcomes the employee and who resolves outstanding items.",
        "output": "Onboarding plan and owners."
      },
      {
        "number": "02",
        "period": "Explain the role and how the team works",
        "detail": "First day",
        "text": "Introduce the team, communication channels and first tasks. Give the employee a handbook with practical information.",
        "output": "A handbook tailored to the company."
      },
      {
        "number": "03",
        "period": "Support the first tasks",
        "detail": "First week",
        "text": "Agree on observable goals and review the first tasks. The manager identifies questions, missing access and support needs.",
        "output": "Manager checklist and check-ins."
      },
      {
        "number": "04",
        "period": "Review progress and next steps",
        "detail": "By day 30",
        "text": "Review progress with the manager, gather feedback and assign owners to follow-up actions.",
        "output": "Review meeting and action plan."
      }
    ],
    "deliverables": [
      [
        "First 30 days plan",
        "A schedule with milestones, owners and dates suited to the role and working arrangements."
      ],
      [
        "Onboarding handbook",
        "Editable company introduction, contacts, communication channels and internal guidance approved by the organization."
      ],
      [
        "Manager checklist",
        "Track preparation, early tasks and outstanding issues with an owner and due date for each item."
      ],
      [
        "Follow-up and review",
        "Check-ins and a final meeting to record feedback and next steps. The proposal specifies the format, attendees and number of meetings."
      ]
    ],
    "faq": [
      [
        "Does the company need an HR team?",
        "You can work with the company lead or team manager. Assign someone to approve the materials and follow onboarding."
      ],
      [
        "Does this work for remote teams?",
        "Yes. The proposal can cover on-site, remote and hybrid teams and lists the channels, participants and meeting format."
      ],
      [
        "How much does it cost and when does it start?",
        "The proposal gives the price and timeline after scoping the work. Review these terms before accepting and paying."
      ],
      [
        "Does LDR take over from the manager or guarantee retention?",
        "The manager remains responsible for direction and decisions. LDR organizes onboarding and follow-up. Retention and individual outcomes depend on factors outside that scope."
      ]
    ]
  },
  "fr": {
    "stages": [
      {
        "number": "01",
        "period": "Préparer l’arrivée",
        "detail": "Avant le premier jour",
        "text": "Identifiez le poste, les intervenants et les ressources. Confirmez qui accueille le collaborateur et qui résout chaque point en suspens.",
        "output": "Plan d’accueil et responsabilités."
      },
      {
        "number": "02",
        "period": "Présenter le poste et l’équipe",
        "detail": "Premier jour",
        "text": "Présentez l’équipe, les canaux et les premières tâches. Remettez un guide avec les informations pratiques.",
        "output": "Guide d’accueil adapté à l’entreprise."
      },
      {
        "number": "03",
        "period": "Accompagner les premières activités",
        "detail": "Première semaine",
        "text": "Fixez des objectifs observables et suivez les tâches. Le responsable repère les questions, les accès manquants et les besoins d’aide.",
        "output": "Liste de suivi et points avec le responsable."
      },
      {
        "number": "04",
        "period": "Faire le bilan et préparer la suite",
        "detail": "Au plus tard le 30e jour",
        "text": "Examinez le parcours, recueillez les retours et attribuez les actions de suivi.",
        "output": "Réunion de bilan et plan d’action."
      }
    ],
    "deliverables": [
      [
        "Plan des 30 premiers jours",
        "Calendrier avec des jalons, des responsables et des dates adaptés au poste et aux modalités de travail."
      ],
      [
        "Guide d’accueil",
        "Document modifiable avec la présentation de l’entreprise, les contacts, les canaux et les consignes internes validées."
      ],
      [
        "Liste de suivi du responsable",
        "Suivez la préparation, les tâches et les problèmes avec un responsable et une échéance."
      ],
      [
        "Suivi et bilan",
        "Points de suivi et réunion finale pour consigner les retours et la suite. La proposition précise le nombre de réunions, les participants et le format."
      ]
    ],
    "faq": [
      [
        "Faut-il avoir un service RH ?",
        "Le dirigeant ou le responsable d’équipe peut coordonner le travail. Désignez une personne pour valider les supports et suivre l’accueil."
      ],
      [
        "Le programme convient-il au travail à distance ?",
        "Oui. La proposition peut couvrir le travail sur site, à distance ou hybride et précise les canaux, les intervenants et le format des réunions."
      ],
      [
        "Quel est le prix et quand le travail commence-t-il ?",
        "Le prix et le délai sont définis après examen du périmètre. Consultez les conditions de la proposition avant de l’accepter et de payer."
      ],
      [
        "LDR remplace-t-elle le responsable ou garantit-elle la fidélisation ?",
        "Le responsable garde la direction et les décisions. LDR organise l’accueil et le suivi. La fidélisation et les résultats individuels dépendent d’autres facteurs."
      ]
    ]
  },
  "es": {
    "stages": [
      {
        "number": "01",
        "period": "Preparar la llegada",
        "detail": "Antes del primer día",
        "text": "Identifica el puesto, las personas implicadas y los recursos. Confirma quién recibe al empleado y quién resuelve cada asunto pendiente.",
        "output": "Plan de acogida y responsables."
      },
      {
        "number": "02",
        "period": "Explicar el puesto y el contexto",
        "detail": "Primer día",
        "text": "Presenta el equipo, los canales y las primeras tareas. Entrega un manual con información práctica.",
        "output": "Manual de acogida adaptado a la empresa."
      },
      {
        "number": "03",
        "period": "Acompañar las primeras tareas",
        "detail": "Primera semana",
        "text": "Acuerda objetivos observables y revisa las primeras actividades. El responsable identifica dudas, accesos pendientes y necesidades de apoyo.",
        "output": "Lista del responsable y puntos de seguimiento."
      },
      {
        "number": "04",
        "period": "Revisar el progreso y los próximos pasos",
        "detail": "Hasta el día 30",
        "text": "Revisa el proceso, recoge comentarios y asigna responsables a las acciones de seguimiento.",
        "output": "Reunión de cierre y plan de acción."
      }
    ],
    "deliverables": [
      [
        "Plan de los primeros 30 días",
        "Calendario con hitos, responsables y fechas adaptados al puesto y a la modalidad de trabajo."
      ],
      [
        "Manual de acogida",
        "Documento editable con presentación de la empresa, contactos, canales e instrucciones validadas por la organización."
      ],
      [
        "Lista del responsable",
        "Sigue la preparación, las tareas y los asuntos pendientes con un responsable y un plazo."
      ],
      [
        "Seguimiento y cierre",
        "Revisiones y reunión final para registrar comentarios y próximos pasos. La propuesta fija el formato, los participantes y la cantidad de reuniones."
      ]
    ],
    "faq": [
      [
        "¿La empresa necesita un departamento de RR. HH.?",
        "Puede coordinarlo la dirección o el responsable del equipo. Designa a alguien que valide los materiales y supervise la acogida."
      ],
      [
        "¿Sirve para equipos remotos?",
        "Sí. La propuesta puede cubrir equipos presenciales, remotos o híbridos y precisa los canales, participantes y formato de las reuniones."
      ],
      [
        "¿Cuánto cuesta y cuándo empieza?",
        "El precio y el plazo se definen después de evaluar el alcance. Revisa las condiciones antes de aceptar y pagar."
      ],
      [
        "¿LDR reemplaza al responsable o garantiza la permanencia?",
        "El responsable conserva la orientación y las decisiones. LDR organiza la acogida y el seguimiento. La permanencia y los resultados individuales dependen de otros factores."
      ]
    ]
  }
} as const;

const COPY = {
  "pt": {
    "proposal": "Solicitar proposta gratuita",
    "label": "Integração de novos colaboradores",
    "hero": "Da contratação às primeiras tarefas, cada pessoa sabe qual é o próximo passo.",
    "problem": "Quando as orientações ficam dispersas, o novo colaborador depende de descobrir sozinho como trabalhar. A LDR ajuda a transformar essas informações num percurso organizado, com o gestor como referência.",
    "audience": "Indicado para empresas que vão receber pessoas, abrir uma equipa ou organizar um processo de acolhimento que hoje depende de instruções informais.",
    "start": "Comece com o que precisa agora",
    "choice": "Um recurso gratuito ou um plano acompanhado.",
    "offer": "Utilize o checklist básico por sua conta. Para adaptar os materiais e organizar o acompanhamento, peça uma proposta com âmbito, prazo e valor definidos.",
    "viewCheck": "Ver checklist gratuito",
    "journey": "O percurso",
    "plan": "Os primeiros 30 dias, organizados em quatro etapas.",
    "timing": "O plano conta a partir da entrada do colaborador. A preparação dos materiais começa no prazo acordado após a contratação; datas e intervenientes são confirmados com a empresa.",
    "deliverables": "O que pode integrar a sua proposta.",
    "scope": "Para dimensionar o trabalho, analisamos o número de pessoas e funções, a data de entrada, os materiais existentes e a disponibilidade do gestor. A empresa valida o conteúdo interno e mantém a responsabilidade pela gestão dos colaboradores.",
    "free": "Acesso livre · Sem registo ou pagamento",
    "checklist": "Checklist básico para começar hoje.",
    "actions": "Doze ações para preparar a chegada e acompanhar o primeiro mês. No ficheiro editável, preencha o responsável, o prazo e o estado de cada ação.",
    "download": "Descarregar checklist gratuito (.txt)",
    "caution": "Adapte o recurso aos procedimentos da empresa. Não inclua palavras-passe, documentos de identificação ou dados clínicos. O checklist organiza o acolhimento e não substitui obrigações laborais ou formação obrigatória.",
    "hiring": "Como contratar o acompanhamento.",
    "requestStep": "1. Apresente a necessidade",
    "requestBody": "O pedido de proposta é gratuito. Indique funções, número de pessoas, modalidade de trabalho e data prevista de entrada.",
    "reviewStep": "2. Reveja a proposta",
    "reviewBody": "A equipa prepara e aprova o âmbito, as entregas, o prazo e o valor. A proposta fica disponível na Minha Área, na conta com o mesmo e-mail do pedido.",
    "payStep": "3. Aceite e pague com segurança",
    "payBody": "Após o seu aceite, o pagamento é feito pelo Stripe. Solicitar informação ou descarregar o checklist não gera cobrança.",
    "deliveryStep": "4. Acompanhe a execução",
    "deliveryBody": "A execução começa após confirmação segura do pagamento, no prazo acordado. Reuniões são organizadas conforme a proposta; quando há sessões agendáveis, o agendamento só é liberado após o pagamento.",
    "faq": "Antes de pedir a proposta.",
    "explore": "Explorar serviços empresariais",
    "title": "Uma chegada preparada. Um primeiro mês com direção.",
    "intro": "Integração de novos colaboradores para pequenas empresas: organize o acolhimento, distribua responsabilidades e acompanhe os primeiros 30 dias com um plano que a equipa consegue pôr em prática.",
    "section": "Começar a integração",
    "delivery": "Entrega",
    "evidence": "Verificação"
  },
  "en": {
    "proposal": "Request a free proposal",
    "label": "Employee onboarding",
    "hero": "Give every person a clear next step, from hiring to their first tasks.",
    "problem": "Scattered instructions leave new employees to figure things out on their own. LDR puts those instructions into a clear plan with the manager as the point of contact.",
    "audience": "For employers welcoming new hires, setting up a team or replacing informal onboarding instructions.",
    "start": "Choose where to start",
    "choice": "A free checklist or a supported onboarding plan.",
    "offer": "Use the checklist on your own. For tailored materials and follow-up, request a proposal with a defined scope, timeline and price.",
    "viewCheck": "View the free checklist",
    "journey": "The onboarding plan",
    "plan": "The first 30 days in four stages.",
    "timing": "The plan starts when the employee joins. Materials are prepared on the agreed schedule after hiring the service. Dates and participants are confirmed with the company.",
    "deliverables": "What your proposal can include",
    "scope": "We assess headcount, roles, start dates, existing materials and manager availability. The company approves internal content and remains responsible for managing its employees.",
    "free": "Free access · No registration or payment",
    "checklist": "A checklist you can use today.",
    "actions": "Twelve actions to prepare for a new hire and support their first month. Record the owner, due date and status for each action in the editable file.",
    "download": "Download the free checklist (.txt)",
    "caution": "Adapt the checklist to company procedures. Keep passwords, identity documents and clinical information out of it. Employment obligations and mandatory training still apply.",
    "hiring": "How to hire onboarding support",
    "requestStep": "1. Tell us what you need",
    "requestBody": "Requesting a proposal is free. Include roles, headcount, working arrangements and expected start dates.",
    "reviewStep": "2. Review your proposal",
    "reviewBody": "We confirm the scope, deliverables, timeline and price. Find the proposal in your account using the same email address you entered in the request.",
    "payStep": "3. Accept and pay securely",
    "payBody": "After acceptance, payment is handled by Stripe. Asking for information and downloading the checklist are free.",
    "deliveryStep": "4. Follow delivery",
    "deliveryBody": "Work starts on the agreed schedule after payment confirmation. Any meetings follow the proposal. Bookable sessions become available after payment.",
    "faq": "Before you request a proposal",
    "explore": "Explore business services",
    "title": "Prepare the arrival and give the first month direction.",
    "intro": "Employee onboarding for small businesses. Plan the welcome, assign responsibilities and support the first 30 days with a plan your team can use.",
    "section": "Get started with onboarding",
    "delivery": "Deliverable",
    "evidence": "Verification"
  },
  "fr": {
    "proposal": "Demander une proposition gratuite",
    "label": "Intégration des collaborateurs",
    "hero": "Clarifiez la prochaine étape, du recrutement aux premières tâches.",
    "problem": "Quand les consignes sont dispersées, la personne recrutée doit trouver seule ses repères. LDR concrétise ces consignes dans un parcours avec le responsable comme référent.",
    "audience": "Pour les entreprises qui accueillent de nouveaux collaborateurs, constituent une équipe ou souhaitent structurer un accueil informel.",
    "start": "Choisissez votre point de départ",
    "choice": "Une liste gratuite ou un plan avec accompagnement.",
    "offer": "Utilisez la liste en autonomie. Pour adapter les supports et organiser le suivi, demandez une proposition qui précise le périmètre, le délai et le prix.",
    "viewCheck": "Voir la liste gratuite",
    "journey": "Le parcours d’intégration",
    "plan": "Les 30 premiers jours en quatre étapes.",
    "timing": "Le plan débute à l’arrivée du collaborateur. La préparation des supports suit le calendrier convenu après la commande. L’entreprise confirme les dates et les participants.",
    "deliverables": "Ce que votre proposition peut inclure",
    "scope": "Nous étudions les effectifs, les postes, les dates de début, les supports existants et la disponibilité du responsable. L’entreprise valide le contenu interne et garde la responsabilité de la gestion des collaborateurs.",
    "free": "Accès libre · Sans inscription ni paiement",
    "checklist": "Une liste à utiliser dès aujourd’hui.",
    "actions": "Douze actions pour préparer l’arrivée et suivre le premier mois. Le fichier modifiable permet d’indiquer le responsable, l’échéance et le statut.",
    "download": "Télécharger la liste gratuite (.txt)",
    "caution": "Adaptez la liste aux procédures de votre entreprise. Ne consignez ni mots de passe, ni pièces d’identité, ni renseignements cliniques. Les obligations relatives au travail et aux formations obligatoires restent applicables.",
    "hiring": "Comment obtenir un accompagnement",
    "requestStep": "1. Présentez votre besoin",
    "requestBody": "La demande est gratuite. Indiquez les postes, les effectifs, les modalités de travail et les dates de début prévues.",
    "reviewStep": "2. Examinez la proposition",
    "reviewBody": "Nous confirmons le périmètre, les livrables, le délai et le prix. Retrouvez la proposition dans votre compte avec l’adresse e-mail utilisée pour la demande.",
    "payStep": "3. Acceptez et payez en toute sécurité",
    "payBody": "Après acceptation, le paiement se fait via Stripe. La demande d’informations et le téléchargement sont gratuits.",
    "deliveryStep": "4. Suivez la réalisation",
    "deliveryBody": "Le travail commence selon le calendrier convenu après confirmation du paiement. Les réunions suivent la proposition. Les créneaux réservables s’ouvrent après le paiement.",
    "faq": "Avant de demander une proposition",
    "explore": "Découvrir les services aux entreprises",
    "title": "Préparer l’arrivée et structurer le premier mois.",
    "intro": "Intégration pour les petites entreprises. Préparez l’accueil, répartissez les responsabilités et accompagnez les 30 premiers jours avec un plan adapté à votre équipe.",
    "section": "Commencer l’intégration",
    "delivery": "Livrable",
    "evidence": "Vérification"
  },
  "es": {
    "proposal": "Solicitar una propuesta gratuita",
    "label": "Integración de nuevos empleados",
    "hero": "Aclara el siguiente paso desde la contratación hasta las primeras tareas.",
    "problem": "Cuando las instrucciones están dispersas, la persona contratada tiene que orientarse por su cuenta. LDR organiza las indicaciones en un itinerario con el responsable como referente.",
    "audience": "Para empresas que incorporan personas, crean un equipo o quieren estructurar un proceso de acogida informal.",
    "start": "Elige cómo empezar",
    "choice": "Una lista gratuita o un plan con acompañamiento.",
    "offer": "Usa la lista por tu cuenta. Para adaptar los materiales y organizar el seguimiento, pide una propuesta con alcance, plazo y precio definidos.",
    "viewCheck": "Ver la lista gratuita",
    "journey": "El proceso de integración",
    "plan": "Los primeros 30 días en cuatro etapas.",
    "timing": "El plan empieza con la incorporación. Los materiales se preparan en el plazo acordado tras contratar el servicio. Las fechas y los participantes se confirman con la empresa.",
    "deliverables": "Qué puede incluir tu propuesta",
    "scope": "Evaluamos el número de personas y puestos, las fechas de inicio, los materiales existentes y la disponibilidad del responsable. La empresa valida el contenido interno y sigue siendo responsable de gestionar al personal.",
    "free": "Acceso libre · Sin registro ni pago",
    "checklist": "Una lista para empezar hoy.",
    "actions": "Doce acciones para preparar la llegada y acompañar el primer mes. Anota el responsable, el plazo y el estado de cada acción en el archivo editable.",
    "download": "Descargar la lista gratuita (.txt)",
    "caution": "Adapta la lista a los procedimientos de la empresa. Evita anotar contraseñas, documentos de identidad o datos clínicos. Siguen vigentes las obligaciones laborales y de formación.",
    "hiring": "Cómo contratar el acompañamiento",
    "requestStep": "1. Cuéntanos qué necesitas",
    "requestBody": "Pedir una propuesta es gratis. Indica los puestos, el número de personas, la modalidad de trabajo y las fechas previstas.",
    "reviewStep": "2. Revisa la propuesta",
    "reviewBody": "Confirmamos el alcance, las entregas, el plazo y el precio. Consulta la propuesta en tu cuenta con el mismo correo que usaste en la solicitud.",
    "payStep": "3. Acepta y paga de forma segura",
    "payBody": "Tras aceptar, paga a través de Stripe. Pedir información y descargar la lista es gratis.",
    "deliveryStep": "4. Sigue la ejecución",
    "deliveryBody": "El trabajo comienza en el plazo acordado tras confirmar el pago. Las reuniones siguen la propuesta. Las sesiones con reserva quedan disponibles después del pago.",
    "faq": "Antes de solicitar la propuesta",
    "explore": "Explorar los servicios empresariales",
    "title": "Prepara la llegada y organiza el primer mes.",
    "intro": "Integración para pequeñas empresas. Organiza la acogida, asigna responsabilidades y acompaña los primeros 30 días con un plan que tu equipo pueda aplicar.",
    "section": "Empezar la integración",
    "delivery": "Entrega",
    "evidence": "Verificación"
  }
} as const;

function ProposalButton({ secondary = false }: { secondary?: boolean }) {
  const { locale } = useI18n();
  const t = COPY[locale];
  return <Link to="/empresas/proposta" search={{ solution: ONBOARDING_SOLUTION, source: ONBOARDING_SOURCE }}
    className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-center font-bold focus-visible:outline-2 focus-visible:outline-offset-4 ${secondary ? "border border-[#12233a] text-[#12233a]" : "bg-[#12233a] text-white"}`}>
    {t.proposal}
  </Link>;
}

function EmployeeOnboarding() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const details = DETAILS[locale];
  const download = `data:text/plain;charset=utf-8,${encodeURIComponent(onboardingChecklistText(locale))}`;
  return <EnterprisePage proposalSearch={{ solution: ONBOARDING_SOLUTION, source: ONBOARDING_SOURCE }} title={t.title}
    intro={t.intro}>
    <section aria-label={t.section} className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="rounded-3xl bg-[#12233a] p-6 text-white sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#e5d2ac]">{t.label}</p>
        <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-white">{t.hero}</h2>
        <p className="mt-5 leading-7 text-slate-200">{t.problem}</p>
        <p className="mt-5 text-sm leading-6 text-slate-200">{t.audience}</p>
      </div>
      <aside className="flex flex-col justify-between rounded-3xl border border-[#d8c9a9] bg-white p-6 sm:p-8">
        <div><p className="text-sm font-bold text-[#866a3c]">{t.start}</p>
          <h2 className="mt-3 font-serif text-2xl font-bold">{t.choice}</h2>
          <p className="mt-4 leading-7 text-slate-600">{t.offer}</p></div>
        <div className="mt-6 flex flex-col gap-3"><ProposalButton /><a href="#checklist-gratuito" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#d8c9a9] px-5 py-3 text-center font-bold">{t.viewCheck}</a></div>
      </aside>
    </section>

    <section aria-labelledby="onboarding-plan" className="mt-16">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#866a3c]">{t.journey}</p>
      <h2 id="onboarding-plan" className="mt-3 font-serif text-3xl font-bold sm:text-4xl">{t.plan}</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-600">{t.timing}</p>
      <ol className="mt-7 grid gap-5 md:grid-cols-2">{details.stages.map(stage => <li key={stage.number} className="rounded-2xl border border-[#d8c9a9] bg-white p-6">
        <div className="flex items-center justify-between gap-4"><span className="font-serif text-4xl text-[#866a3c]">{stage.number}</span><span className="text-sm text-slate-600">{stage.detail}</span></div>
        <h3 className="mt-4 font-serif text-2xl font-bold">{stage.period}</h3><p className="mt-3 leading-7 text-slate-600">{stage.text}</p>
        <p className="mt-5 border-t border-slate-200 pt-4 text-sm font-semibold">{t.delivery}: {stage.output}</p>
      </li>)}</ol>
    </section>

    <section aria-labelledby="onboarding-deliverables" className="mt-16 rounded-3xl border border-[#d8c9a9] bg-white p-6 sm:p-9">
      <h2 id="onboarding-deliverables" className="font-serif text-3xl font-bold">{t.deliverables}</h2>
      <dl className="mt-7 grid gap-7 sm:grid-cols-2">{details.deliverables.map(([title, text]) => <div key={title}><dt className="text-lg font-bold">{title}</dt><dd className="mt-2 leading-7 text-slate-600">{text}</dd></div>)}</dl>
      <p className="mt-7 border-t border-slate-200 pt-5 text-sm leading-7 text-slate-600">{t.scope}</p>
    </section>

    <section id="checklist-gratuito" aria-labelledby="onboarding-checklist" className="mt-16 scroll-mt-6">
      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#866a3c]">{t.free}</p>
      <h2 id="onboarding-checklist" className="mt-3 font-serif text-3xl font-bold sm:text-4xl">{t.checklist}</h2>
      <p className="mt-4 max-w-3xl leading-7 text-slate-600">{t.actions}</p>
      <a href={download} download={locale === "pt" ? "LDR-checklist-integracao-colaboradores.txt" : `LDR-onboarding-checklist-${locale}.txt`} className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#12233a] px-6 py-3 text-center font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4">{t.download}</a>
      <ol className="mt-7 grid gap-4 sm:grid-cols-2">{onboardingChecklist(locale).map((item, index) => <li key={item.task} className="rounded-2xl border border-[#d8c9a9] bg-white p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#866a3c]">{String(index + 1).padStart(2, "0")} · {item.period}</p>
        <p className="mt-3 font-semibold leading-7">{item.task}</p><p className="mt-2 text-sm leading-6 text-slate-600">{t.evidence}: {item.evidence}</p>
      </li>)}</ol>
      <p className="mt-5 text-sm leading-7 text-slate-600">{t.caution}</p>
    </section>

    <section aria-labelledby="onboarding-hiring" className="mt-16 rounded-3xl border border-[#d8c9a9] bg-[#eee8dc] p-6 sm:p-9">
      <h2 id="onboarding-hiring" className="font-serif text-3xl font-bold">{t.hiring}</h2>
      <ol className="mt-6 grid gap-5 sm:grid-cols-2">
        <li><h3 className="font-bold">{t.requestStep}</h3><p className="mt-2 leading-7 text-slate-700">{t.requestBody}</p></li>
        <li><h3 className="font-bold">{t.reviewStep}</h3><p className="mt-2 leading-7 text-slate-700">{t.reviewBody}</p></li>
        <li><h3 className="font-bold">{t.payStep}</h3><p className="mt-2 leading-7 text-slate-700">{t.payBody}</p></li>
        <li><h3 className="font-bold">{t.deliveryStep}</h3><p className="mt-2 leading-7 text-slate-700">{t.deliveryBody}</p></li>
      </ol><div className="mt-7"><ProposalButton /></div>
    </section>

    <section aria-labelledby="onboarding-questions" className="mt-16">
      <h2 id="onboarding-questions" className="font-serif text-3xl font-bold">{t.faq}</h2>
      <div className="mt-6 divide-y divide-[#d8c9a9] border-y border-[#d8c9a9]">
        {details.faq.map(([question, answer]) => <details key={question} className="py-5"><summary className="cursor-pointer text-lg font-semibold leading-7 focus-visible:outline-2 focus-visible:outline-offset-4">{question}</summary><p className="mt-3 max-w-3xl leading-7 text-slate-600">{answer}</p></details>)}
      </div>
      <div className="mt-8 flex flex-wrap gap-4"><ProposalButton secondary /><Link to="/empresas/servicos" className="inline-flex min-h-12 items-center px-2 font-bold underline">{t.explore}</Link></div>
    </section>
  </EnterprisePage>;
}
