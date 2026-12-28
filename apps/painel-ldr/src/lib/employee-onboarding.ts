export const ONBOARDING_SOLUTION = "Integração de novos colaboradores" as const;
export const ONBOARDING_SOURCE = "integracao-colaboradores" as const;

export const ONBOARDING_CHECKLIST = [
  { period: "Antes da chegada", task: "Nomear o gestor responsável e a pessoa de referência para dúvidas do dia a dia.", evidence: "Nomes e contactos confirmados no plano de acolhimento." },
  { period: "Antes da chegada", task: "Confirmar horário, local ou acesso remoto, equipamentos e instruções para o primeiro dia.", evidence: "Mensagem de boas-vindas enviada pelo canal acordado." },
  { period: "Antes da chegada", task: "Preparar os acessos necessários à função e definir quem os autoriza.", evidence: "Lista de acessos com responsável e estado; sem palavras-passe no documento." },
  { period: "Primeiro dia", task: "Apresentar a equipa, os canais de comunicação e a quem recorrer em cada situação.", evidence: "Mapa de contactos entregue e apresentação realizada." },
  { period: "Primeiro dia", task: "Explicar a função, as prioridades iniciais e as regras de trabalho relevantes.", evidence: "Responsabilidades e primeiras tarefas revistas com o gestor." },
  { period: "Primeiro dia", task: "Verificar se equipamentos e acessos funcionam e registar o que falta resolver.", evidence: "Pendências com responsável e data prevista de resolução." },
  { period: "Primeira semana", task: "Demonstrar uma tarefa habitual e acompanhar a primeira execução.", evidence: "Exemplo de trabalho revisto e dúvidas registadas." },
  { period: "Primeira semana", task: "Combinar objetivos observáveis para os primeiros 30 dias.", evidence: "Até três objetivos com critérios de conclusão acordados." },
  { period: "Primeira semana", task: "Fazer uma conversa curta sobre clareza da função, recursos e dificuldades encontradas.", evidence: "Ações de apoio definidas em conjunto, sem recolher informação clínica." },
  { period: "Dias 8 a 30", task: "Realizar os pontos de acompanhamento previstos e verificar a resolução das pendências.", evidence: "Registo de decisões, responsáveis e próximos passos." },
  { period: "Dias 8 a 30", task: "Recolher feedback do colaborador e do gestor sobre o processo de acolhimento.", evidence: "Ajustes concretos ao manual, às instruções ou ao apoio disponível." },
  { period: "Dias 8 a 30", task: "Encerrar o ciclo com uma revisão dos objetivos e um plano para a etapa seguinte.", evidence: "Síntese da reunião de encerramento e ações para continuidade." },
] as const;

const TRANSLATIONS = {
  "en": {
    "periods": [
      "Before arrival",
      "First day",
      "First week",
      "Days 8–30"
    ],
    "actions": [
      [
        "Name the manager and the main contact for day-to-day questions.",
        "Names and contact details are confirmed in the onboarding plan."
      ],
      [
        "Confirm working hours, location or remote access, equipment and first-day instructions.",
        "The welcome message was sent through the agreed channel."
      ],
      [
        "Prepare role-specific access and identify who approves it.",
        "Access list has an owner and status for each item. Keep passwords out of the checklist."
      ],
      [
        "Introduce the team, communication channels and the right contacts for common questions.",
        "The contact list was shared and introductions took place."
      ],
      [
        "Explain the role, early priorities and relevant workplace procedures.",
        "The manager reviewed responsibilities and initial tasks."
      ],
      [
        "Check equipment and access, then record outstanding issues.",
        "Each outstanding issue has an owner and a target date."
      ],
      [
        "Demonstrate a typical task and support the employee on their first attempt.",
        "A work example was reviewed and questions were recorded."
      ],
      [
        "Agree on observable goals for the first 30 days.",
        "Up to three goals have agreed completion criteria."
      ],
      [
        "Discuss role clarity, resources and difficulties in a brief check-in.",
        "Support actions are agreed without collecting clinical information."
      ],
      [
        "Hold the scheduled check-ins and verify that outstanding issues were resolved.",
        "Decisions, owners and next steps are recorded."
      ],
      [
        "Gather feedback from the employee and manager about onboarding.",
        "Specific improvements to the handbook, instructions or support are identified."
      ],
      [
        "Review the goals and agree on a plan for the next stage.",
        "Review notes and follow-up actions are recorded."
      ]
    ],
    "file": [
      "LDR ECOSYSTEM — EMPLOYEE ONBOARDING CHECKLIST",
      "First 30 days | Free resource",
      "Company: ____________________  Role: ____________________",
      "Start date: ______________  Responsible manager: ____________________",
      "Evidence",
      "Owner: ____________________  Due date: __________  Status: __________",
      "Adapt the actions to the role, working arrangements and company procedures.",
      "Keep passwords, identification documents and clinical information out of this checklist.",
      "This checklist supports onboarding. Employment obligations and mandatory training still apply.",
      "Using the checklist does not purchase a service or create a charge."
    ]
  },
  "fr": {
    "periods": [
      "Avant l’arrivée",
      "Premier jour",
      "Première semaine",
      "Jours 8 à 30"
    ],
    "actions": [
      [
        "Désigner le responsable et la personne à contacter pour les questions courantes.",
        "Les noms et coordonnées figurent dans le plan d’accueil."
      ],
      [
        "Confirmer les horaires, le lieu ou l’accès à distance, le matériel et les consignes du premier jour.",
        "Le message de bienvenue a été envoyé par le canal convenu."
      ],
      [
        "Préparer les accès liés au poste et identifier qui les autorise.",
        "Chaque accès a un responsable et un statut. Garder les mots de passe hors du document."
      ],
      [
        "Présenter l’équipe, les canaux de communication et les interlocuteurs.",
        "Le répertoire a été remis et les présentations ont eu lieu."
      ],
      [
        "Expliquer le poste, les premières priorités et les procédures de travail applicables.",
        "Le responsable a revu les missions et les premières tâches."
      ],
      [
        "Vérifier le matériel et les accès, puis noter les points à résoudre.",
        "Chaque point a un responsable et une échéance."
      ],
      [
        "Montrer une tâche courante et accompagner sa première réalisation.",
        "Un exemple a été revu et les questions ont été notées."
      ],
      [
        "Fixer des objectifs observables pour les 30 premiers jours.",
        "Les critères de réalisation sont convenus pour trois objectifs au maximum."
      ],
      [
        "Échanger brièvement sur la clarté du poste, les ressources et les difficultés.",
        "Les actions de soutien sont définies sans collecte d’informations cliniques."
      ],
      [
        "Tenir les points de suivi et vérifier la résolution des problèmes.",
        "Les décisions, les responsables et les suites sont consignés."
      ],
      [
        "Recueillir les retours du collaborateur et du responsable sur l’accueil.",
        "Des améliorations concrètes du guide, des consignes ou du soutien ont été identifiées."
      ],
      [
        "Faire le bilan des objectifs et définir le plan de la prochaine étape.",
        "La synthèse du bilan et les actions de suivi sont consignées."
      ]
    ],
    "file": [
      "ÉCOSYSTÈME LDR — LISTE D’ACCUEIL DES COLLABORATEURS",
      "Les 30 premiers jours | Ressource gratuite",
      "Entreprise : ____________________  Poste : ____________________",
      "Date de début : ______________  Responsable : ____________________",
      "Vérification",
      "Responsable : ____________________  Échéance : __________  Statut : __________",
      "Adaptez les actions au poste, aux modalités de travail et aux procédures de l’entreprise.",
      "Ne consignez aucun mot de passe, document d’identité ou renseignement clinique.",
      "Cette liste facilite l’accueil. Les obligations relatives au travail et aux formations obligatoires continuent de s’appliquer.",
      "L’utilisation de cette liste ne souscrit aucun service et ne génère aucun frais."
    ]
  },
  "es": {
    "periods": [
      "Antes de la llegada",
      "Primer día",
      "Primera semana",
      "Días 8 a 30"
    ],
    "actions": [
      [
        "Designar al responsable y a la persona de referencia para las dudas cotidianas.",
        "Los nombres y datos de contacto constan en el plan de acogida."
      ],
      [
        "Confirmar horario, ubicación o acceso remoto, equipos e instrucciones del primer día.",
        "Se envió el mensaje de bienvenida por el canal acordado."
      ],
      [
        "Preparar los accesos del puesto e indicar quién los autoriza.",
        "Cada acceso tiene responsable y estado. Mantén las contraseñas fuera del documento."
      ],
      [
        "Presentar al equipo, los canales de comunicación y las personas de referencia.",
        "Se entregó la lista de contactos y se hicieron las presentaciones."
      ],
      [
        "Explicar el puesto, las prioridades iniciales y los procedimientos de trabajo.",
        "El responsable revisó las funciones y las primeras tareas."
      ],
      [
        "Comprobar equipos y accesos, y anotar las incidencias pendientes.",
        "Cada incidencia tiene responsable y fecha prevista."
      ],
      [
        "Demostrar una tarea habitual y acompañar su primera ejecución.",
        "Se revisó un ejemplo de trabajo y se anotaron las dudas."
      ],
      [
        "Acordar objetivos observables para los primeros 30 días.",
        "Hasta tres objetivos tienen criterios de cumplimiento acordados."
      ],
      [
        "Mantener una breve conversación sobre el puesto, los recursos y las dificultades.",
        "Se acordaron medidas de apoyo sin recopilar información clínica."
      ],
      [
        "Realizar los seguimientos previstos y comprobar la resolución de incidencias.",
        "Se registraron decisiones, responsables y próximos pasos."
      ],
      [
        "Recoger comentarios del empleado y el responsable sobre la acogida.",
        "Se identificaron mejoras concretas para el manual, las instrucciones o el apoyo."
      ],
      [
        "Revisar los objetivos y acordar un plan para la siguiente etapa.",
        "Se registraron el resumen de la reunión y las acciones de seguimiento."
      ]
    ],
    "file": [
      "ECOSISTEMA LDR — LISTA DE INTEGRACIÓN DE EMPLEADOS",
      "Primeros 30 días | Recurso gratuito",
      "Empresa: ____________________  Puesto: ____________________",
      "Fecha de inicio: ______________  Responsable: ____________________",
      "Verificación",
      "Responsable: ____________________  Fecha límite: __________  Estado: __________",
      "Adapta las acciones al puesto, la modalidad de trabajo y los procedimientos de la empresa.",
      "No incluyas contraseñas, documentos de identidad ni información clínica.",
      "Esta lista facilita la acogida. Las obligaciones laborales y de formación siguen vigentes.",
      "Utilizar la lista no contrata servicios ni genera cargos."
    ]
  }
} as const;

type ChecklistLocale = "pt" | keyof typeof TRANSLATIONS;
const CHECKLIST_URL = "https://ldrecossistema.online/empresas/integracao-colaboradores";

export function onboardingChecklist(locale: ChecklistLocale = "pt") {
  if (locale === "pt") return ONBOARDING_CHECKLIST;
  const { actions, periods } = TRANSLATIONS[locale];
  return actions.map(([task, evidence], index) => ({ period: periods[Math.floor(index / 3)]!, task, evidence }));
}

/** A plain-text resource with the same actions displayed on the page; no form or tracking. */
export function onboardingChecklistText(locale: ChecklistLocale = "pt"): string {
  if (locale !== "pt") {
    const [title, subtitle, company, start, verification, tracker, ...notes] = TRANSLATIONS[locale].file;
    return [
      title, subtitle, CHECKLIST_URL, "", company, start, "",
      ...onboardingChecklist(locale).flatMap(({ period, task, evidence }, index) => [
        `${index + 1}. [ ] ${period} — ${task}`,
        `   ${verification}: ${evidence}`,
        `   ${tracker}`,
        "",
      ]),
      ...notes,
      "",
    ].join("\n");
  }
  return [
    "ECOSSISTEMA LDR — CHECKLIST BÁSICO DE INTEGRAÇÃO",
    "Primeiros 30 dias | Recurso gratuito",
    CHECKLIST_URL,
    "",
    "Empresa: ____________________  Função: ____________________",
    "Data de início: ______________  Gestor responsável: ____________________",
    "",
    ...ONBOARDING_CHECKLIST.flatMap((item, index) => [
      `${index + 1}. [ ] ${item.period} — ${item.task}`,
      `   Evidência: ${item.evidence}`,
      "   Responsável: ____________________  Prazo: __________  Estado: __________",
      "",
    ]),
    "Adapte as ações à função, à modalidade de trabalho e aos procedimentos da empresa.",
    "Não registe palavras-passe, documentos de identificação ou dados clínicos neste checklist.",
    "Este recurso organiza o acolhimento; não substitui obrigações laborais ou formação obrigatória.",
    "A utilização do checklist não contrata serviços nem gera qualquer cobrança.",
    "",
  ].join("\n");
}
