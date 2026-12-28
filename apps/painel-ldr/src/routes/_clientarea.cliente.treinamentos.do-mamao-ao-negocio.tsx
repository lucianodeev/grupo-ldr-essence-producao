import { ACADEMY_CERTIFICATE_PRICES } from "@/lib/academy-certificate-pricing";
import { curriculumItem } from "@/lib/curriculum-item";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowLeft, BookOpen, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Download,
  FileCheck2, GraduationCap, LockKeyhole, MessageCircle, Moon, PenLine, Settings2, Sun, Video,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  clientCreateDoMamaoProjectReviewCheckout,
  clientDoMamaoCertificatePayment,
  clientStartDoMamaoCertificateCheckout,
  clientDoMamaoTrainingExperience,
  clientSaveDoMamaoTrainingState,
  clientSubmitDoMamaoProject,
} from "@/lib/training-commerce.functions";
import { clientAddLibraryComment, clientLearningHub } from "@/lib/learning.functions";
import { useI18n } from "@/lib/i18n";
import { getDoMamaoCurriculum, PROGRAM_SUMMARY, type TrainingLocale } from "@/content/do-mamao-curriculum";
import { TrainingSlideExperience } from "@/components/training-slide-experience";
import { EmbeddedTrainingForum } from "@/components/embedded-training-forum";

export const Route = createFileRoute("/_clientarea/cliente/treinamentos/do-mamao-ao-negocio")({ component: DoMamaoTraining });

type Locale = TrainingLocale;
type Area = "inicio" | "aula" | "manual" | "projeto" | "encontros" | "forum";
type DayState = {
  objectiveAnswers: Record<string,string>;
  writtenAnswers: Record<string,string>;
  quizAnswers: Record<string,number>;
  completedAt?: string | null;
  updatedAt?: string | null;
};
type Activities = Record<string,DayState>;

const UI={
  pt:{back:"Treinamentos",meta:"Formação · 3 meses · 300 horas",lifetime:"Acesso vitalício",progress:"Progresso",start:"Início",lesson:"Aula",manual:"Meu Manual",project:"Projeto",live:"Encontros",continue:"Continuar aula do dia",how:"Como funciona sua formação",howText:"São 90 aulas disponíveis para estudar no seu ritmo, com teoria, conexão com a história, quiz, atividade de campo e 10 perguntas.",daily:"Estude no seu ritmo",dailyText:"Leia as aulas no seu ritmo, faça o quiz, aplique as atividades e responda 7 perguntas objetivas + 3 perguntas escritas.",meet:"Encontros opcionais",meetText:"6 encontros ao vivo, 2 por mês, para dúvidas, empreendedorismo, experiências, networking e assuntos complementares. Presença não obrigatória.",evaluation:"Projeto e avaliação",evaluationText:"Ao final de cada mês, envie a evolução do seu projeto. São 3 avaliações humanas incluídas, com correções, feedback e liberação do mês seguinte após aprovação.",today:"Aula liberada hoje",days:"dias de jornada",day:"Dia",month:"Mês",locked:"Ainda bloqueada",available:"Disponível",complete:"Concluída",reading:"Leitura da aula",story:"Da história para a prática",example:"Exemplo",field:"Atividade de campo",quiz:"Quiz de compreensão",questions:"Atividade do professor · 10 perguntas",objective:"Perguntas objetivas",written:"Perguntas para pesquisar, testar e corrigir",saveDraft:"Salvar progresso",finish:"Concluir aula",needAll:"Para concluir, responda o quiz, as 7 perguntas objetivas e as 3 perguntas escritas com no mínimo 500 e no máximo 1.000 caracteres cada.",saved:"Progresso salvo",syncing:"Salvando…",manualTitle:"Manual do Meu Negócio",manualText:"Suas respostas viram um documento vivo do seu negócio. Revise decisões, evidências e correções ao longo dos 90 dias.",signature:"Sua assinatura no Manual",signatureHelp:"Digite seu nome como deseja assinar a versão final.",downloadManual:"Gerar PDF do Manual",downloadCertificate:"Gerar Certificado em PDF",certificateWait:"O certificado fica disponível conforme as regras da formação após a conclusão oficial.",program:"Conteúdo programático",projectLocked:"A avaliação mensal abre após concluir as 30 aulas correspondentes e, a partir do mês 2, após a aprovação da avaliação anterior.",projectReady:"Seu projeto já pode ser enviado para avaliação.",credits:"Créditos disponíveis",projectName:"Nome do projeto",projectLink:"Link do projeto (opcional)",projectText:"Cole ou descreva seu projeto aqui",submit:"Enviar para avaliação",extra:"Nova avaliação",extraHelp:"As 3 avaliações mensais estão incluídas. Depois delas, cada nova avaliação é paga separadamente e não exige recompra do curso.",sent:"Projetos enviados",noSent:"Nenhum projeto enviado ainda.",noLive:"Nenhum encontro publicado no momento.",join:"Participar",recording:"Gravação",notices:"Avisos",noNotice:"Nenhum aviso novo.",qa:"Perguntas e respostas",ask:"Escreva sua dúvida…",send:"Enviar",appearance:"Aparência e idioma",light:"Claro",dark:"Escuro",font:"Tamanho",review:"Rever",score:"Acertos",manualEmpty:"Conclua aulas para começar a construir seu Manual do Negócio.",loading:"Carregando…",loadError:"Não foi possível abrir o treinamento.",lessonsCount:"90 aulas",questionsDay:"10 perguntas/dia"},
  en:{back:"Training",meta:"Training · 3 months · 300 hours",lifetime:"Lifetime access",progress:"Progress",start:"Home",lesson:"Lesson",manual:"My Manual",project:"Project",live:"Meetings",continue:"Continue today’s lesson",how:"How your training works",howText:"All 90 lessons are available for self-paced study, with theory, a story connection, quiz, field activity and 10 questions.",daily:"Study at your own pace",dailyText:"Study the lessons at your own pace, take the quiz, apply the field activity and answer 7 objective + 3 written questions.",meet:"Optional meetings",meetText:"6 live meetings, 2 per month, for questions, entrepreneurship, experiences, networking and complementary topics. Attendance is optional.",evaluation:"Project and review",evaluationText:"At the end of each month, submit your project progress. Three human reviews are included, with feedback and the next month unlocked after approval.",today:"Lesson available today",days:"days in journey",day:"Day",month:"Month",locked:"Locked",available:"Available",complete:"Completed",reading:"Lesson reading",story:"From story to practice",example:"Example",field:"Field activity",quiz:"Knowledge quiz",questions:"Teacher activity · 10 questions",objective:"Objective questions",written:"Research, test and correction questions",saveDraft:"Save progress",finish:"Complete lesson",needAll:"To complete, answer the quiz, 7 objective questions and 3 written questions with between 500 and 1,000 characters each.",saved:"Progress saved",syncing:"Saving…",manualTitle:"My Business Manual",manualText:"Your answers become a living business document. Review decisions, evidence and corrections throughout the 90 days.",signature:"Your signature on the Manual",signatureHelp:"Type your name as you want it to appear in the final version.",downloadManual:"Generate Manual PDF",downloadCertificate:"Generate Certificate PDF",certificateWait:"The certificate becomes available according to the training rules after official completion.",program:"Program content",projectLocked:"The monthly review opens after the corresponding 30 lessons are completed and, from month 2 onward, after the previous review is approved.",projectReady:"Your project can now be submitted for review.",credits:"Available credits",projectName:"Project name",projectLink:"Project link (optional)",projectText:"Paste or describe your project here",submit:"Submit for review",extra:"New review",extraHelp:"Three monthly reviews are included. After them, each additional review is paid separately and does not require repurchasing.",sent:"Submitted projects",noSent:"No project submitted yet.",noLive:"No meeting published.",join:"Join",recording:"Recording",notices:"Announcements",noNotice:"No new announcements.",qa:"Questions and answers",ask:"Write your question…",send:"Send",appearance:"Appearance and language",light:"Light",dark:"Dark",font:"Size",review:"Review",score:"Score",manualEmpty:"Complete lessons to start building your Business Manual.",loading:"Loading…",loadError:"Unable to open the training.",lessonsCount:"90 lessons",questionsDay:"10 questions/day"},
  fr:{back:"Formations",meta:"Formation · 3 mois · 300 heures",lifetime:"Accès à vie",progress:"Progression",start:"Accueil",lesson:"Cours",manual:"Mon Manuel",project:"Projet",live:"Rencontres",continue:"Continuer le cours du jour",how:"Comment fonctionne votre formation",howText:"Les 90 cours sont disponibles pour étudier à votre rythme, avec théorie, lien avec l’histoire, quiz, activité terrain et 10 questions.",daily:"Étudiez à votre rythme",dailyText:"Étudiez les cours à votre rythme, faites le quiz, appliquez l’activité et répondez à 7 questions objectives + 3 écrites.",meet:"Rencontres facultatives",meetText:"6 rencontres, 2 par mois, pour questions, entrepreneuriat, expériences, networking et thèmes complémentaires. Présence facultative.",evaluation:"Projet et évaluation",evaluationText:"À la fin de chaque mois, envoyez l’évolution de votre projet. Trois évaluations humaines sont incluses, avec feedback et déblocage du mois suivant après approbation.",today:"Cours disponible aujourd’hui",days:"jours de parcours",day:"Jour",month:"Mois",locked:"Bloqué",available:"Disponible",complete:"Terminé",reading:"Lecture du cours",story:"De l’histoire à la pratique",example:"Exemple",field:"Activité terrain",quiz:"Quiz",questions:"Activité du professeur · 10 questions",objective:"Questions objectives",written:"Questions de recherche, test et correction",saveDraft:"Enregistrer",finish:"Terminer le cours",needAll:"Pour terminer, répondez au quiz, aux 7 questions objectives et aux 3 réponses écrites entre 500 et 1 000 caractères chacune.",saved:"Progression enregistrée",syncing:"Enregistrement…",manualTitle:"Manuel de Mon Entreprise",manualText:"Vos réponses deviennent un document vivant de votre entreprise.",signature:"Votre signature sur le Manuel",signatureHelp:"Tapez votre nom comme vous souhaitez signer la version finale.",downloadManual:"Générer le PDF du Manuel",downloadCertificate:"Générer le certificat PDF",certificateWait:"Le certificat devient disponible selon les règles après la validation officielle.",program:"Programme",projectLocked:"L’évaluation mensuelle s’ouvre après les 30 cours correspondants et, dès le mois 2, après l’approbation de l’évaluation précédente.",projectReady:"Votre projet peut être envoyé.",credits:"Crédits disponibles",projectName:"Nom du projet",projectLink:"Lien du projet (optionnel)",projectText:"Collez ou décrivez votre projet ici",submit:"Envoyer",extra:"Nouvelle évaluation",extraHelp:"Les 3 évaluations mensuelles sont incluses. Toute évaluation supplémentaire est ensuite payante, sans rachat de la formation.",sent:"Projets envoyés",noSent:"Aucun projet envoyé.",noLive:"Aucune rencontre publiée.",join:"Participer",recording:"Enregistrement",notices:"Annonces",noNotice:"Aucune annonce.",qa:"Questions et réponses",ask:"Écrivez votre question…",send:"Envoyer",appearance:"Apparence et langue",light:"Clair",dark:"Sombre",font:"Taille",review:"Revoir",score:"Score",manualEmpty:"Terminez des cours pour construire votre Manuel d’Entreprise."},
  es:{back:"Entrenamientos",meta:"Formación · 3 meses · 300 horas",lifetime:"Acceso vitalicio",progress:"Progreso",start:"Inicio",lesson:"Clase",manual:"Mi Manual",project:"Proyecto",live:"Encuentros",continue:"Continuar la clase de hoy",how:"Cómo funciona tu formación",howText:"Las 90 clases están disponibles para estudiar a tu ritmo, con teoría, conexión con la historia, quiz, actividad de campo y 10 preguntas.",daily:"Estudia a tu ritmo",dailyText:"Estudia las clases a tu ritmo, haz el quiz, aplica la actividad y responde 7 preguntas objetivas + 3 escritas.",meet:"Encuentros opcionales",meetText:"6 encuentros, 2 por mes, para dudas, emprendimiento, experiencias, networking y temas complementarios. Asistencia opcional.",evaluation:"Proyecto y evaluación",evaluationText:"Al final de cada mes, envía la evolución de tu proyecto. Se incluyen 3 evaluaciones humanas, con feedback y liberación del mes siguiente tras la aprobación.",today:"Clase disponible hoy",days:"días de recorrido",day:"Día",month:"Mes",locked:"Bloqueada",available:"Disponible",complete:"Completada",reading:"Lectura de la clase",story:"De la historia a la práctica",example:"Ejemplo",field:"Actividad de campo",quiz:"Quiz",questions:"Actividad del profesor · 10 preguntas",objective:"Preguntas objetivas",written:"Preguntas para investigar, probar y corregir",saveDraft:"Guardar progreso",finish:"Completar clase",needAll:"Para completar, responde el quiz, las 7 preguntas objetivas y las 3 escritas entre 500 y 1.000 caracteres cada una.",saved:"Progreso guardado",syncing:"Guardando…",manualTitle:"Manual de Mi Negocio",manualText:"Tus respuestas se convierten en un documento vivo de tu negocio.",signature:"Tu firma en el Manual",signatureHelp:"Escribe tu nombre como quieres firmar la versión final.",downloadManual:"Generar PDF del Manual",downloadCertificate:"Generar certificado PDF",certificateWait:"El certificado queda disponible según las reglas después de la finalización oficial.",program:"Contenido programático",projectLocked:"La evaluación mensual se abre al completar las 30 clases correspondientes y, desde el mes 2, tras aprobar la evaluación anterior.",projectReady:"Tu proyecto ya puede enviarse.",credits:"Créditos disponibles",projectName:"Nombre del proyecto",projectLink:"Enlace del proyecto (opcional)",projectText:"Pega o describe tu proyecto aquí",submit:"Enviar",extra:"Nueva evaluación",extraHelp:"Las 3 evaluaciones mensuales están incluidas. Después, cada evaluación adicional es de pago y no exige recomprar la formación.",sent:"Proyectos enviados",noSent:"Aún no hay proyectos.",noLive:"No hay encuentros publicados.",join:"Participar",recording:"Grabación",notices:"Avisos",noNotice:"No hay avisos.",qa:"Preguntas y respuestas",ask:"Escribe tu duda…",send:"Enviar",appearance:"Apariencia e idioma",light:"Claro",dark:"Oscuro",font:"Tamaño",review:"Revisar",score:"Aciertos",manualEmpty:"Completa clases para construir tu Manual del Negocio."}
};

function cohortName(value:number|null|undefined){if(!value||value<1)return null;let n=value,out="";while(n>0){n--;out=String.fromCharCode(65+(n%26))+out;n=Math.floor(n/26);}return `Turma ${out}`;}
function blankDay():DayState { return {objectiveAnswers:{},writtenAnswers:{},quizAnswers:{}}; }
function isDayComplete(value?:DayState){
  if(!value)return false;
  return Object.values(value.objectiveAnswers??{}).filter(Boolean).length>=7 &&
    Object.values(value.writtenAnswers??{}).filter(v=>typeof v==="string"&&v.trim().length>=500&&v.length<=1000).length>=3 &&
    Object.values(value.quizAnswers??{}).filter(v=>typeof v==="number").length>=3;
}

function DoMamaoTraining(){
  const {locale:appLocale}=useI18n();
  const locale=(appLocale==="pt"||appLocale==="en"||appLocale==="fr"||appLocale==="es"?appLocale:"pt") as Locale;
  const c={
    loading:locale==="en"?"Loading…":locale==="fr"?"Chargement…":locale==="es"?"Cargando…":"Carregando…",
    loadError:locale==="en"?"Unable to load the training.":locale==="fr"?"Impossible de charger la formation.":locale==="es"?"No se pudo cargar la formación.":"Não foi possível carregar a formação.",
    lessonsCount:locale==="en"?"90 lessons":locale==="fr"?"90 leçons":locale==="es"?"90 lecciones":"90 aulas",
    questionsDay:locale==="en"?"10 questions per lesson":locale==="fr"?"10 questions par leçon":locale==="es"?"10 preguntas por lección":"10 questões por aula",
    ...UI[locale],
  };
  const curriculum=useMemo(()=>getDoMamaoCurriculum(locale),[locale]);
  const [area,setArea]=useState<Area>("inicio");
  const [theme,setTheme]=useState<"light"|"dark">("light");
  const [scale,setScale]=useState(1);
  const [selectedDay,setSelectedDay]=useState(1);
  const [activities,setActivities]=useState<Activities>({});
  const activitiesRef=useRef<Activities>({});
  const [signature,setSignature]=useState("");
  const [syncLabel,setSyncLabel]=useState(""); const [completedMessageDay,setCompletedMessageDay]=useState<number|null>(null); const completionRequestedRef=useRef<number|null>(null);
  const [localProgress,setLocalProgress]=useState(0);
  const [completedAt,setCompletedAt]=useState<string|null>(null);
  const [certificateAt,setCertificateAt]=useState<string|null>(null);
  const [question,setQuestion]=useState("");
  const [projectTitle,setProjectTitle]=useState(""); const [projectUrl,setProjectUrl]=useState(""); const [projectText,setProjectText]=useState("");

  const certificatePaymentFn = useServerFn(clientDoMamaoCertificatePayment);
  const startCertificateCheckout = useServerFn(clientStartDoMamaoCertificateCheckout);
  const certificateEligible = Boolean(completedAt && certificateAt && Date.parse(certificateAt) <= Date.now());
  const certificatePayment = useQuery({
    queryKey: ["do-mamao-certificate-payment"],
    queryFn: () => certificatePaymentFn({}),
    enabled: certificateEligible,
  });
  const certificateCheckout = useMutation({
    mutationFn: startCertificateCheckout,
    onSuccess: ({ url }) => window.location.assign(url),
  });
  const certificateCopy = {
    pt: ["Certificado opcional", "Verificar pagamento", "Não foi possível iniciar o pagamento."],
    en: ["Optional certificate", "Check payment", "Payment could not be started."],
    fr: ["Certificat facultatif", "Vérifier le paiement", "Impossible de lancer le paiement."],
    es: ["Certificado opcional", "Verificar pago", "No se pudo iniciar el pago."],
  }[locale];
  const experienceFn=useServerFn(clientDoMamaoTrainingExperience);
  const saveFn=useServerFn(clientSaveDoMamaoTrainingState);
  const learningFn=useServerFn(clientLearningHub);
  const commentFn=useServerFn(clientAddLibraryComment);
  const submitProjectFn=useServerFn(clientSubmitDoMamaoProject);
  const reviewCheckoutFn=useServerFn(clientCreateDoMamaoProjectReviewCheckout);
  const qc=useQueryClient();
  const {data,isLoading,error}=useQuery({queryKey:["do-mamao-training-experience"],queryFn:()=>experienceFn({})});
  const {data:learning}=useQuery({queryKey:["client-learning-hub"],queryFn:()=>learningFn({})});

  useEffect(()=>{try{const t=localStorage.getItem("ldr-training-theme");if(t==="dark"||t==="light")setTheme(t);const s=Number(localStorage.getItem("ldr-training-scale"));if(s>=.85&&s<=1.3)setScale(s);}catch{}},[]);
  useEffect(()=>{try{localStorage.setItem("ldr-training-theme",theme);localStorage.setItem("ldr-training-scale",String(scale));}catch{}},[theme,scale]);
  useEffect(()=>{
    if(!data)return;
    const state=(data.trainingState??{}) as Record<string,unknown>;
    const saved=(state["dailyActivities"]&&typeof state["dailyActivities"]==="object"?state["dailyActivities"]:{}) as Activities;
    activitiesRef.current=saved; setActivities(saved); setSignature(typeof state["studentSignature"]==="string"?state["studentSignature"]:data.studentName??"");
    setLocalProgress(Number(data.progressPercent??0)); setCompletedAt(data.completedAt??null); setCertificateAt(data.certificateAvailableAt??null);
    const unlocked=90;
    const last=typeof state["lastDay"]==="number"?state["lastDay"]:unlocked; setSelectedDay(Math.min(unlocked,Math.max(1,last)));
  },[data]);

  const save=useMutation({
    mutationFn:async(input:{activities:Activities;lastDay:number;signature:string})=>saveFn({data:{state:{...((data?.trainingState??{}) as Record<string,unknown>),dailyActivities:input.activities,lastDay:input.lastDay,lastPanel:`day-${input.lastDay}`,studentSignature:input.signature}}}),
    onMutate:()=>setSyncLabel(c["syncing"]),
    onSuccess:(r)=>{setSyncLabel(c["saved"]);setLocalProgress(Number(r.progressPercent??0));setCompletedAt(r.completedAt??null);setCertificateAt(r.certificateAvailableAt??null);if(completionRequestedRef.current!==null){setCompletedMessageDay(completionRequestedRef.current);completionRequestedRef.current=null;}}, onError:()=>{completionRequestedRef.current=null;setSyncLabel(locale==="pt"?"Falha ao sincronizar. Tente novamente.":locale==="fr"?"Échec de la synchronisation. Réessayez.":locale==="es"?"Error al sincronizar. Inténtalo de nuevo.":"Sync failed. Please try again.");}
  });
  const ask=useMutation({mutationFn:()=>commentFn({data:{body:question,trainingId:data!.trainingId}}),onSuccess:async()=>{setQuestion("");await qc.invalidateQueries({queryKey:["client-learning-hub"]});}});
  const submitProject=useMutation({mutationFn:()=>submitProjectFn({data:{title:projectTitle,projectUrl,projectText}}),onSuccess:async()=>{setProjectTitle("");setProjectUrl("");setProjectText("");await qc.invalidateQueries({queryKey:["do-mamao-training-experience"]});}});
  const buyReview=useMutation({mutationFn:(market:"BR"|"INTL")=>reviewCheckoutFn({data:{market}}),onSuccess:(r)=>{if(r.url)window.location.assign(r.url);}});

  useEffect(()=>{
    if(!data)return;
    const timer=window.setTimeout(()=>{
      const current=activitiesRef.current;
      if(!Object.keys(current).length)return;
      try{localStorage.setItem("ldr-training-draft",JSON.stringify({activities:current,lastDay:selectedDay,signature,updatedAt:new Date().toISOString()}));}catch{}
      if(!save.isPending)save.mutate({activities:current,lastDay:selectedDay,signature});
    },1400);
    return()=>window.clearTimeout(timer);
  },[activities,selectedDay,signature]);

  if(isLoading)return <div className="s8-card">{c["loading"]}</div>;
  if(error||!data)return <div className="s8-card">{c["loadError"]}</div>;

  const startDate=new Date(data.enrolledAt);
  const journeyDays=Math.max(0,Math.floor((Date.now()-startDate.getTime())/86400000));
  const unlockedDay=90;
  const currentLesson=curriculum[selectedDay-1];
  const currentState=activities[String(selectedDay)]??blankDay();
  const currentComplete=isDayComplete(currentState);
  const completedDays=Object.values(activities).filter(isDayComplete).length;
  const dark=theme==="dark";
  const shell=dark?"bg-[#140b10] text-[#f8efe9]":"bg-[#fffaf2] text-[#32111b]";
  const card=dark?"border-[#70513e] bg-[#21151b]":"border-[#ead3a2] bg-white";
  const soft=dark?"bg-[#2c1b23]":"bg-[#fff3dd]";
  const input=dark?"border-[#715241] bg-[#160f13] text-white placeholder:text-[#aa9ba0]":"border-[#dfcca5] bg-white text-[#32111b]";
  const sessions=learning?.sessions?.filter((x:any)=>x.training_id===data.trainingId)??[];
  const announcements=(learning?.announcements?.filter((x:any)=>x.training_id===data.trainingId)??[]).slice(0,5);
  const comments=(learning?.comments?.filter((x:any)=>x.training_id===data.trainingId)??[]).slice(-10);
  const certificateReady=certificateEligible && certificatePayment.data?.certificatePaid === true;

  function updateDay(mutator:(draft:DayState)=>DayState){
    const source=activitiesRef.current;
    const base=source[String(selectedDay)]??blankDay();
    const updated=mutator({...base,objectiveAnswers:{...base.objectiveAnswers},writtenAnswers:{...base.writtenAnswers},quizAnswers:{...base.quizAnswers},updatedAt:new Date().toISOString()});
    const next={...source,[String(selectedDay)]:updated};
    activitiesRef.current=next;
    setActivities(next);
    try{localStorage.setItem("ldr-training-draft",JSON.stringify({activities:next,lastDay:selectedDay,signature,updatedAt:new Date().toISOString()}));}catch{}
  }
  function persist(markComplete=false){
    const source=activitiesRef.current;
    const base=source[String(selectedDay)]??blankDay();
    const nextDay={...base,completedAt:markComplete&&isDayComplete(base)?(base.completedAt??new Date().toISOString()):(base.completedAt??null),updatedAt:new Date().toISOString()};
    const next={...source,[String(selectedDay)]:nextDay};
    activitiesRef.current=next;
    setActivities(next);
    try{localStorage.setItem("ldr-training-draft",JSON.stringify({activities:next,lastDay:selectedDay,signature,updatedAt:new Date().toISOString()}));}catch{}
    if(markComplete&&isDayComplete(nextDay)) completionRequestedRef.current=selectedDay;
    save.mutate({activities:next,lastDay:selectedDay,signature});
  }
  function goDay(day:number){if(day<1||day>unlockedDay)return;setSelectedDay(day);setArea("aula");window.scrollTo({top:0,behavior:"smooth"});}

  async function generateManualPdf(){
    if(!data)return;
    const {jsPDF}=await import("jspdf"); const doc=new jsPDF({unit:"mm",format:"a4"}); let y=18;
    const add=(text:string,size=10,bold=false)=>{doc.setFont("times",bold?"bold":"normal");doc.setFontSize(size);const lines=doc.splitTextToSize(text,174);if(y+lines.length*5>282){doc.addPage();y=18;}doc.text(lines,18,y);y+=lines.length*5+2;};
    doc.setDrawColor(91,8,36);doc.setLineWidth(1);doc.rect(10,10,190,277);doc.setTextColor(91,8,36);add("MANUAL DO MEU NEGÓCIO",20,true);doc.setTextColor(40,30,35);add("Do Mamão ao Negócio · Formação de 3 meses · 300 horas",11,true);add(`${data.studentName} · ${new Date().toLocaleDateString(locale==="pt"?"pt-BR":locale==="fr"?"fr-FR":locale==="es"?"es-ES":"en-US")}`,10);
    const answered=curriculum.filter(l=>activities[String(l.day)]);
    if(!answered.length)add(c["manualEmpty"],11);
    for(const lesson of answered){const st=activities[String(lesson.day)];if(!st)continue;add(`Dia ${lesson.day} · ${lesson.manualSection} · ${lesson.title}`,12,true);lesson.questions.forEach(q=>{const ans=q.type==="objective"?st.objectiveAnswers[q.id]:st.writtenAnswers[q.id];if(ans){add(q.prompt,9,true);add(String(ans),9);}});}
    add("Síntese do processo",12,true);PROGRAM_SUMMARY[locale].forEach(x=>add(`• ${x}`,9));
    add("Assinatura do participante",10,true);doc.setFont("times","italic");doc.setFontSize(16);doc.text(signature||data.studentName||"",18,y+4);y+=14;doc.setFont("times","italic");doc.setFontSize(15);doc.text("Luciano Rodrigues Almeida",18,y+4);doc.setFont("times","normal");doc.setFontSize(8);doc.text("Formação Do Mamão ao Negócio",18,y+10);doc.save("manual-do-meu-negocio.pdf");
  }

  async function generateCertificatePdf(){
    if(!certificateReady||!data)return;
    const {jsPDF}=await import("jspdf");const doc=new jsPDF({orientation:"landscape",unit:"mm",format:"a4"});const w=297,h=210;doc.setDrawColor(91,8,36);doc.setLineWidth(2);doc.rect(8,8,w-16,h-16);doc.setDrawColor(215,173,84);doc.setLineWidth(.7);doc.rect(12,12,w-24,h-24);
    doc.setTextColor(91,8,36);doc.setFont("times","bold");doc.setFontSize(28);doc.text("CERTIFICADO DE CONCLUSÃO",w/2,38,{align:"center"});doc.setTextColor(45,35,40);doc.setFont("times","normal");doc.setFontSize(13);doc.text(locale==="pt"?"Certificamos que":locale==="fr"?"Nous certifions que":locale==="es"?"Certificamos que":"This certifies that",w/2,53,{align:"center"});doc.setFont("times","bold");doc.setFontSize(24);doc.text(data.studentName||"",w/2,68,{align:"center"});doc.setFont("times","normal");doc.setFontSize(12);doc.text(locale==="pt"?"concluiu a formação Do Mamão ao Negócio, com carga horária de 300 horas e duração mínima de 90 dias.":locale==="fr"?"a terminé la formation De la Papaye à l’Entreprise, 300 heures, durée minimale de 90 jours.":locale==="es"?"completó la formación De la Papaya al Negocio, 300 horas y duración mínima de 90 días.":"completed From Papaya to Business, 300 hours with a minimum duration of 90 days.",w/2,82,{align:"center",maxWidth:245});
    doc.setFontSize(9);let yy=100;PROGRAM_SUMMARY[locale].forEach(line=>{const ls=doc.splitTextToSize(line,235);doc.text(ls,w/2,yy,{align:"center"});yy+=ls.length*4+3;});
    const start=startDate.toLocaleDateString(locale==="pt"?"pt-BR":locale==="fr"?"fr-FR":locale==="es"?"es-ES":"en-US");const end=new Date(completedAt!).toLocaleDateString(locale==="pt"?"pt-BR":locale==="fr"?"fr-FR":locale==="es"?"es-ES":"en-US");doc.setFontSize(9);doc.text(`${start} — ${end}`,w/2,151,{align:"center"});doc.setFont("times","italic");doc.setFontSize(18);doc.text("Luciano Rodrigues Almeida",w/2,172,{align:"center"});doc.setFont("times","normal");doc.setFontSize(9);doc.text("Luciano Rodrigues Almeida · Grupo LDR Essence",w/2,179,{align:"center"});doc.save("certificado-do-mamao-ao-negocio.pdf");
  }

  const groupedManual=curriculum.reduce<Record<string,number>>((acc,l)=>{if(isDayComplete(activities[String(l.day)]))acc[l.manualSection]=(acc[l.manualSection]??0)+1;return acc;},{});
  const nav:[Area,string,any][]=[["inicio",c["start"],BookOpen],["aula",c["lesson"],GraduationCap],["manual",c["manual"],FileCheck2],["projeto",c["project"],PenLine],["encontros",c["live"],Video]];

  function impactFor(day:number){
    const lesson=curriculum[day-1]; const topic=lesson?.theme??"seu negócio"; const variant=(day-1)%6;
    const templates={
      pt:[`Uma ideia sobre ${topic} só ganha valor quando encontra a realidade.`,`O mercado não responde ao que você pretende fazer; responde ao que você coloca em prática sobre ${topic}.`,`Clareza sobre ${topic} cresce quando você testa, observa e corrige.`,`Decisão sem aplicação é intenção. Hoje, transforme ${topic} em movimento.`,`Pequenos testes em ${topic} ensinam mais do que grandes planos sem execução.`,`Seu negócio muda quando o aprendizado sobre ${topic} vira uma decisão observável.`],
      en:[`An idea about ${topic} gains value only when it meets reality.`,`The market does not respond to intentions; it responds to what you put into practice about ${topic}.`,`Clarity about ${topic} grows when you test, observe and correct.`,`A decision without application is only intention. Turn ${topic} into movement today.`,`Small tests around ${topic} teach more than large plans without execution.`,`Your business changes when learning about ${topic} becomes an observable decision.`],
      fr:[`Une idée sur ${topic} prend de la valeur lorsqu’elle rencontre la réalité.`,`Le marché ne répond pas à vos intentions, mais à ce que vous mettez en pratique sur ${topic}.`,`La clarté sur ${topic} grandit quand vous testez, observez et corrigez.`,`Une décision sans application reste une intention. Transformez ${topic} en mouvement aujourd’hui.`,`De petits tests sur ${topic} enseignent plus que de grands plans sans exécution.`,`Votre activité change lorsque l’apprentissage sur ${topic} devient une décision observable.`],
      es:[`Una idea sobre ${topic} gana valor cuando se encuentra con la realidad.`,`El mercado no responde a tus intenciones; responde a lo que pones en práctica sobre ${topic}.`,`La claridad sobre ${topic} crece cuando pruebas, observas y corriges.`,`Una decisión sin aplicación es solo intención. Convierte ${topic} en movimiento hoy.`,`Pequeñas pruebas sobre ${topic} enseñan más que grandes planes sin ejecución.`,`Tu negocio cambia cuando lo aprendido sobre ${topic} se convierte en una decisión observable.`]
    } as const; return templates[locale][variant];
  }
  function completionCopy(day:number){const month=curriculum[day-1]?.month??1; if(locale==="pt")return month===1?"Por hoje, você fez o que precisava. Agora leve esta aula para a realidade: observe, teste e aplique. Amanhã voltamos com mais um passo para construir clareza no seu negócio.":month===2?"A aula terminou, mas o teste começa agora. Use o que respondeu hoje no mercado, observe o resultado e traga essa realidade para a próxima etapa. Amanhã continuamos.":"Você já não está apenas planejando: está construindo. Transforme a decisão de hoje em uma ação concreta. Amanhã damos mais um passo para consolidar o seu negócio."; if(locale==="fr")return month===1?"Pour aujourd’hui, vous avez fait l’essentiel. Mettez maintenant ce cours en pratique : observez, testez et appliquez. Demain, nous avancerons d’une nouvelle étape.":month===2?"Le cours se termine, mais le test commence maintenant. Appliquez ce que vous avez écrit, observez le résultat et revenez demain avec cette réalité.":"Vous ne faites plus que planifier : vous construisez. Transformez la décision d’aujourd’hui en action concrète. Demain, nous consoliderons une nouvelle étape."; if(locale==="es")return month===1?"Por hoy, hiciste lo que necesitabas. Ahora lleva esta clase a la realidad: observa, prueba y aplica. Mañana volvemos con un nuevo paso.":month===2?"La clase terminó, pero la prueba empieza ahora. Aplica lo que respondiste, observa el resultado y vuelve mañana con esa realidad.":"Ya no estás solo planificando: estás construyendo. Convierte la decisión de hoy en una acción concreta. Mañana daremos otro paso para consolidar tu negocio."; return month===1?"You did what you needed for today. Now take the lesson into reality: observe, test and apply. Tomorrow we return with the next step.":month===2?"The lesson is over, but the test starts now. Apply what you wrote, observe the result and bring that reality into tomorrow’s lesson.":"You are no longer only planning: you are building. Turn today’s decision into a concrete action. Tomorrow we take another step toward consolidating your business.";}

  return <div className={`min-h-screen min-w-0 overflow-x-hidden rounded-3xl p-2 pb-24 transition-colors sm:p-4 ${shell}`} style={{fontSize:`${scale}rem`}}>
    <header className="rounded-3xl border border-[#d7ad54] bg-[#5b0824] p-4 text-white shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3"><a href="/cliente/treinamentos" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#f2d38b]"><ArrowLeft className="h-4 w-4"/>{c["back"]}</a><details className="relative"><summary className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-white/20 bg-white/10"><Settings2 className="h-4 w-4"/></summary><div className="absolute right-0 z-30 mt-2 w-64 rounded-2xl border border-[#d7ad54]/50 bg-[#32101c] p-3 shadow-xl"><p className="text-xs font-bold text-[#efd18e]">{c["appearance"]}</p><div className="mt-2 grid grid-cols-2 gap-2"><button onClick={()=>setTheme("light")} className="rounded-xl border border-white/20 p-2 text-sm"><Sun className="mx-auto h-4 w-4"/>{c["light"]}</button><button onClick={()=>setTheme("dark")} className="rounded-xl border border-white/20 p-2 text-sm"><Moon className="mx-auto h-4 w-4"/>{c["dark"]}</button></div><p className="mt-3 text-xs font-bold text-[#efd18e]">{c["font"]}</p><div className="mt-2 flex gap-2"><button onClick={()=>setScale(v=>Math.max(.85,Number((v-.05).toFixed(2))))} className="flex-1 rounded-xl border border-white/20 p-2">A−</button><button onClick={()=>setScale(v=>Math.min(1.3,Number((v+.05).toFixed(2))))} className="flex-1 rounded-xl border border-white/20 p-2">A+</button></div></div></details></div>
      <div className="mt-3"><p className="text-xs font-black uppercase tracking-[.16em] text-[#d7ad54]">{c["meta"]}</p><h1 className="mt-1 font-serif text-3xl font-bold text-[#fff7e9]">Do Mamão ao Negócio</h1><div className="mt-2 flex flex-wrap gap-2 text-xs font-bold"><span className="rounded-full bg-white/10 px-3 py-1.5">{c["lifetime"]}</span><span className="rounded-full bg-white/10 px-3 py-1.5">{c["lessonsCount"]}</span><span className="rounded-full bg-white/10 px-3 py-1.5">{c["questionsDay"]}</span>{data.cohortNumber?<span className="rounded-full bg-[#d7ad54] px-3 py-1.5 font-black text-[#42111d]">{locale==="pt"?`Você faz parte da ${cohortName(data.cohortNumber)}`:locale==="fr"?`Vous faites partie de la ${cohortName(data.cohortNumber)}`:locale==="es"?`Formas parte de la ${cohortName(data.cohortNumber)}`:`You are part of ${cohortName(data.cohortNumber)}`}</span>:null}</div></div>
      <div className="mt-4"><div className="flex justify-between text-xs font-bold"><span>{c["progress"]}</span><span>{localProgress}% · {completedDays}/90</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full bg-[#d7ad54] transition-all" style={{width:`${localProgress}%`}}/></div></div>
    </header>

    <main className="mx-auto mt-4 max-w-5xl space-y-4">
      {area==="inicio"&&<>
        <section className={`rounded-3xl border p-5 ${card}`}><p className="text-xs font-black uppercase tracking-[.16em] text-[#a67618]">{c["how"]}</p><h2 className="mt-2 font-serif text-3xl font-bold">{c["how"]}</h2><p className="mt-3 leading-7 opacity-80">{c["howText"]}</p><div className="mt-5 grid gap-3 sm:grid-cols-3"><div className={`rounded-2xl p-4 ${soft}`}><CalendarDays className="h-5 w-5 text-[#9e7119]"/><h3 className="mt-2 font-bold">{c["daily"]}</h3><p className="mt-1 text-sm leading-6 opacity-75">{c["dailyText"]}</p></div><div className={`rounded-2xl p-4 ${soft}`}><Video className="h-5 w-5 text-[#9e7119]"/><h3 className="mt-2 font-bold">{c["meet"]}</h3><p className="mt-1 text-sm leading-6 opacity-75">{c["meetText"]}</p></div><div className={`rounded-2xl p-4 ${soft}`}><FileCheck2 className="h-5 w-5 text-[#9e7119]"/><h3 className="mt-2 font-bold">{c["evaluation"]}</h3><p className="mt-1 text-sm leading-6 opacity-75">{c["evaluationText"]}</p></div></div><div className="mt-5 flex flex-col gap-2 sm:flex-row"><button onClick={()=>{setSelectedDay(unlockedDay);setArea("aula")}} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#5b0824] px-5 py-3 font-black text-white sm:w-auto">{c["continue"]}<ChevronRight className="h-4 w-4"/></button><button type="button" onClick={()=>setArea("forum")} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#d7ad54] px-5 py-3 font-black text-[#8a1739] sm:w-auto"><MessageCircle className="h-4 w-4"/>Fórum da comunidade</button></div></section>
        <section className={`rounded-3xl border p-5 ${card}`}><div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-black uppercase tracking-[.15em] text-[#a67618]">{c["today"]}</p><h2 className="mt-1 font-serif text-2xl font-bold">{c["day"]} {unlockedDay} · {curriculumItem(curriculum,unlockedDay-1).theme}</h2></div><div className="rounded-2xl bg-[#5b0824] px-4 py-3 text-center text-white"><strong className="text-xl">{journeyDays+1}</strong><p className="text-[11px] opacity-80">{c["days"]}</p></div></div></section>
        <section className={`rounded-3xl border p-5 ${card}`}><h2 className="font-serif text-2xl font-bold">{c["notices"]}</h2><div className="mt-3 space-y-2">{announcements.length?announcements.map((a:any)=><div key={a.id} className={`rounded-2xl p-3 text-sm ${soft}`}><strong>{a.title}</strong>{a.body?<p className="mt-1 opacity-75">{a.body}</p>:null}</div>):<p className="text-sm opacity-65">{c["noNotice"]}</p>}</div><h2 className="mt-6 font-serif text-2xl font-bold">{c["qa"]}</h2><div className="mt-3 space-y-2">{comments.map((x:any)=><div key={x.id} className={`rounded-2xl border p-3 text-sm ${card}`}><strong className="text-[#9e7119]">{x.author_label||x.author_kind}</strong><p className="mt-1 whitespace-pre-wrap">{x.body}</p></div>)}</div><textarea value={question} onChange={e=>setQuestion(e.target.value)} placeholder={c["ask"]} className={`mt-3 min-h-24 w-full rounded-2xl border p-3 ${input}`}/><button disabled={!question.trim()||ask.isPending} onClick={()=>ask.mutate()} className="mt-2 rounded-xl bg-[#5b0824] px-4 py-2 text-sm font-bold text-white disabled:opacity-40">{c["send"]}</button></section>
      </>}

      {area==="aula"&&<TrainingSlideExperience
        key={selectedDay}
        locale={locale}
        c={c}
        currentLesson={currentLesson}
        currentState={currentState}
        selectedDay={selectedDay}
        unlockedDay={unlockedDay}
        curriculum={curriculum}
        activities={activities}
        currentComplete={currentComplete}
        dark={dark}
        card={card}
        soft={soft}
        input={input}
        updateDay={updateDay}
        persist={persist}
        goDay={goDay}
        savePending={save.isPending}
        syncLabel={syncLabel}
        isDayComplete={isDayComplete}
      />}

      {area==="manual"&&<>
        <section className={`rounded-3xl border p-5 ${card}`}><p className="text-xs font-black uppercase tracking-[.15em] text-[#a67618]">Dashboard</p><h2 className="mt-1 font-serif text-3xl font-bold">{c["manualTitle"]}</h2><p className="mt-3 leading-7 opacity-75">{c["manualText"]}</p><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{Object.keys(groupedManual).length?Object.entries(groupedManual).map(([section,count])=><div key={section} className={`rounded-2xl p-4 ${soft}`}><p className="text-xs font-bold uppercase tracking-wide text-[#9e7119]">{section}</p><p className="mt-2 text-2xl font-black">{count}</p><p className="text-xs opacity-65">{locale==="pt"?"aulas consolidadas":locale==="fr"?"cours consolidés":locale==="es"?"clases consolidadas":"lessons consolidated"}</p></div>):<p className="text-sm opacity-65">{c["manualEmpty"]}</p>}</div><label className="mt-6 block"><span className="font-bold">{c["signature"]}</span><p className="mt-1 text-sm opacity-65">{c["signatureHelp"]}</p><input value={signature} onChange={e=>setSignature(e.target.value)} className={`mt-2 min-h-12 w-full rounded-2xl border px-4 ${input}`}/></label><div className="mt-5 flex flex-col gap-2 sm:flex-row"><button onClick={generateManualPdf} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#5b0824] px-5 py-3 font-black text-white"><Download className="h-4 w-4"/>{c["downloadManual"]}</button><button onClick={generateCertificatePdf} disabled={!certificateReady} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[#d7ad54] px-5 py-3 font-black disabled:opacity-35"><GraduationCap className="h-4 w-4"/>{c["downloadCertificate"]}</button></div>{!certificateEligible && <p className="mt-3 text-sm opacity-65">{c["certificateWait"]}</p>}
      {certificateEligible && !certificateReady && <div className="mt-4 flex flex-wrap items-center gap-3">
        <p>{certificateCopy[0]}</p>
        {(["BRL","EUR"] as const).map(currency=>(
          <button key={currency} type="button" disabled={certificateCheckout.isPending || certificatePayment.isFetching || certificatePayment.isError}
            className="min-h-11 rounded-xl border px-4 font-bold disabled:opacity-60"
            onClick={()=>certificateCheckout.mutate({data:{currency}})}>
            {new Intl.NumberFormat(currency==="BRL"?"pt-BR":locale,{style:"currency",currency}).format(ACADEMY_CERTIFICATE_PRICES[currency]/100)}
          </button>
        ))}
        <button type="button" className="underline" onClick={()=>void certificatePayment.refetch()}>{certificateCopy[1]}</button>
        {certificateCheckout.isError && <p role="alert">{certificateCopy[2]}</p>}
      </div>}</section>
        <section className={`rounded-3xl border p-5 ${card}`}><h2 className="font-serif text-2xl font-bold">{c["program"]}</h2><div className="mt-4 space-y-3">{PROGRAM_SUMMARY[locale].map(x=><div key={x} className={`rounded-2xl p-4 text-sm leading-6 ${soft}`}>{x}</div>)}</div></section>
      </>}

      {area==="projeto"&&<section className={`rounded-3xl border p-5 ${card}`}><h2 className="font-serif text-3xl font-bold">{c["project"]}</h2><p className="mt-2 text-sm opacity-70">{locale==="pt"?"3 avaliações incluídas · 1 ao final de cada mês":locale==="fr"?"3 évaluations incluses · 1 à la fin de chaque mois":locale==="es"?"3 evaluaciones incluidas · 1 al final de cada mes":"3 included reviews · 1 at the end of each month"}</p><div className={`mt-4 rounded-2xl p-4 ${soft}`}><p className="font-bold">{data.projectSubmissionEligible?c["projectReady"]:c["projectLocked"]}</p><p className="mt-1 text-sm opacity-70">{c["credits"]}: {data.availableProjectCredits} · {locale==="pt"?`Avaliações incluídas aprovadas: ${data.includedReviewsCompleted??0}/3`:locale==="fr"?`Évaluations incluses approuvées : ${data.includedReviewsCompleted??0}/3`:locale==="es"?`Evaluaciones incluidas aprobadas: ${data.includedReviewsCompleted??0}/3`:`Included reviews approved: ${data.includedReviewsCompleted??0}/3`}</p></div>{data.projectSubmissionEligible&&data.availableProjectCredits>0?<div className="mt-5 grid gap-3"><input value={projectTitle} onChange={e=>setProjectTitle(e.target.value)} placeholder={c["projectName"]} className={`min-h-12 rounded-2xl border px-4 ${input}`}/><input value={projectUrl} onChange={e=>setProjectUrl(e.target.value)} placeholder={c["projectLink"]} className={`min-h-12 rounded-2xl border px-4 ${input}`}/><textarea value={projectText} onChange={e=>setProjectText(e.target.value)} placeholder={c["projectText"]} className={`min-h-40 rounded-2xl border p-4 ${input}`}/><button onClick={()=>submitProject.mutate()} disabled={submitProject.isPending||!projectTitle.trim()||(!projectUrl.trim()&&!projectText.trim())} className="min-h-12 rounded-2xl bg-[#5b0824] px-5 py-3 font-black text-white disabled:opacity-40">{c["submit"]}</button></div>:null}{(data.includedReviewsCompleted??0)>=3?<div className="mt-7 rounded-2xl border border-[#d7ad54]/60 p-4"><h3 className="font-serif text-xl font-bold">{c["extra"]}</h3><p className="mt-2 text-sm opacity-70">{c["extraHelp"]}</p><div className="mt-3 flex flex-wrap gap-2"><button onClick={()=>buyReview.mutate("BR")} className="rounded-xl bg-[#5b0824] px-4 py-2 text-sm font-bold text-white">R$ 179,90</button><button onClick={()=>buyReview.mutate("INTL")} className="rounded-xl bg-[#5b0824] px-4 py-2 text-sm font-bold text-white">€ 29,90</button></div></div>:null}<h3 className="mt-7 font-serif text-xl font-bold">{c["sent"]}</h3><div className="mt-3 space-y-3">{data.projectSubmissions?.length?data.projectSubmissions.map((p:any)=><div key={p.id} className={`rounded-2xl p-4 ${soft}`}><div className="flex justify-between gap-3"><strong>#{p.submission_number} · {p.title}</strong><span className="text-xs font-bold uppercase text-[#9e7119]">{p.status}</span></div>{p.feedback?<p className="mt-3 whitespace-pre-wrap text-sm leading-6"><strong>Feedback:</strong> {p.feedback}</p>:null}</div>):<p className="text-sm opacity-65">{c["noSent"]}</p>}</div></section>}

      {area==="forum"&&<EmbeddedTrainingForum slug="do-mamao-ao-negocio" title="Do Mamão ao Negócio" accent="#7f1235" soft="#fff7f2"/>}

      {area==="encontros"&&<section className={`rounded-3xl border p-5 ${card}`}><h2 className="font-serif text-3xl font-bold">{c["meet"]}</h2><p className="mt-2 leading-7 opacity-75">{c["meetText"]}</p><div className="mt-5 space-y-3">{sessions.length?sessions.map((s:any)=><article key={s.id} className={`rounded-2xl p-4 ${soft}`}><div className="flex flex-wrap items-start justify-between gap-3"><div><strong>{s.title}</strong>{s.training_cohorts?.cohort_number?<p className="mt-1 text-xs font-black text-[#9e7119]">{locale==="pt"?`Encontro principal da ${cohortName(s.training_cohorts.cohort_number)} · outras turmas também podem participar`:locale==="fr"?`${cohortName(s.training_cohorts.cohort_number)} recommandée · les autres groupes peuvent aussi participer`:locale==="es"?`Encuentro principal de ${cohortName(s.training_cohorts.cohort_number)} · otros grupos también pueden participar`:`Recommended for ${cohortName(s.training_cohorts.cohort_number)} · other cohorts may also join`}</p>:<p className="mt-1 text-xs font-black text-[#9e7119]">{locale==="pt"?"Aberto a todas as turmas":locale==="fr"?"Ouvert à tous les groupes":locale==="es"?"Abierto a todos los grupos":"Open to all cohorts"}</p>}{s.starts_at?<p className="mt-1 text-sm opacity-70">{new Date(s.starts_at).toLocaleString()}</p>:null}</div><div className="flex gap-2">{s.meeting_url?<a href={s.meeting_url} target="_blank" rel="noreferrer" className="rounded-xl bg-[#5b0824] px-3 py-2 text-xs font-bold text-white">{c["join"]}</a>:null}{s.recording_url?<a href={s.recording_url} target="_blank" rel="noreferrer" className="rounded-xl border px-3 py-2 text-xs font-bold">{c["recording"]}</a>:null}</div></div></article>):<p className="text-sm opacity-65">{c["noLive"]}</p>}</div></section>}
    </main>

    {completedMessageDay!==null?<div className="fixed inset-0 z-[80] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"><section className={`w-full max-w-xl rounded-[2rem] border-2 border-[#d7ad54] p-6 shadow-2xl sm:p-8 ${dark?"bg-[#21151b] text-[#fff7e9]":"bg-[#fffaf2] text-[#32111b]"}`} role="dialog" aria-modal="true"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#5b0824] text-[#f2cf78]"><CheckCircle2 className="h-7 w-7"/></div><p className="mt-4 text-center text-xs font-black uppercase tracking-[.18em] text-[#a67618]">{locale==="pt"?"Aula concluída":locale==="fr"?"Cours terminé":locale==="es"?"Clase completada":"Lesson completed"}</p><h2 className="mt-2 text-center font-serif text-3xl font-bold">{locale==="pt"?"Por hoje, você foi o máximo.":locale==="fr"?"Pour aujourd’hui, vous avez fait un excellent travail.":locale==="es"?"Por hoy, hiciste un gran trabajo.":"You did great work today."}</h2><p className="mt-4 text-center leading-7 opacity-80">{completionCopy(completedMessageDay)}</p><blockquote className="mt-5 rounded-2xl border border-[#d7ad54]/50 bg-[#5b0824] p-4 text-center font-serif text-lg font-bold italic text-[#fff4dc]">“{impactFor(completedMessageDay)}”</blockquote><p className="mt-4 text-center text-sm font-bold text-[#9e7119]">{completedMessageDay<90?(locale==="pt"?"Você pode continuar para a próxima aula quando quiser.":locale==="fr"?"Vous pouvez continuer avec le cours suivant quand vous le souhaitez.":locale==="es"?"Puedes continuar con la siguiente clase cuando quieras.":"Continue to the next lesson whenever you are ready."):(locale==="pt"?"Você concluiu a jornada diária. Agora consolide o que construiu.":locale==="fr"?"Vous avez terminé le parcours quotidien. Consolidez maintenant ce que vous avez construit.":locale==="es"?"Has completado el recorrido diario. Ahora consolida lo que construiste.":"You completed the daily journey. Now consolidate what you built.")}</p><div className="mt-6 grid gap-2 sm:grid-cols-2"><button onClick={()=>{const d=completedMessageDay;setCompletedMessageDay(null);setSelectedDay(d);setArea("aula")}} className="min-h-12 rounded-2xl border border-[#5b0824] px-4 font-bold">{locale==="pt"?"Rever o que vou aplicar":locale==="fr"?"Revoir ce que je vais appliquer":locale==="es"?"Revisar lo que voy a aplicar":"Review what I will apply"}</button><button onClick={()=>{setCompletedMessageDay(null);setArea("inicio")}} className="min-h-12 rounded-2xl bg-[#5b0824] px-4 font-black text-white">{locale==="pt"?"Voltar ao início":locale==="fr"?"Retour à l’accueil":locale==="es"?"Volver al inicio":"Back to home"}</button></div></section></div>:null}

    <nav className={`fixed inset-x-2 bottom-2 z-40 mx-auto grid max-w-xl grid-cols-5 rounded-2xl border p-1.5 shadow-2xl backdrop-blur ${dark?"border-[#70513e] bg-[#21151b]/95":"border-[#ead3a2] bg-white/95"}`}>{nav.map(([key,label,Icon])=><button key={key} onClick={()=>setArea(key)} className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] font-bold sm:text-xs ${area===key?"bg-[#5b0824] text-white":"opacity-75"}`}><Icon className="h-4 w-4"/>{label}</button>)}</nav>
  </div>;
}
