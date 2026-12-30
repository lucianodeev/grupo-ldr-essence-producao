import { Link, createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Bell, BookOpen, CalendarDays, ClipboardList, GraduationCap, MessageCircle, PlayCircle, ShoppingBag, UserRound } from "lucide-react";

import { EmptyState, PageHeader, StatCard } from "@/components/central/ui";
import { academyUnifiedCatalog, academyLegacyFreeCourses } from "@/lib/academy-unified-catalog";
import { ACADEMY_FREE_COURSES } from "@/lib/academy-free-courses.catalog";
import { useI18n } from "@/lib/i18n";
import { useClientOverview } from "@/lib/client-portal-data";
import { clientLearningHub } from "@/lib/learning.functions";
import { portalNotifications } from "@/lib/notification-center.functions";

export const Route = createFileRoute("/_clientarea/cliente/")({ component: ClientHome });

const OPEN_ORDER = new Set(["novo", "em_analise", "em_andamento", "aguardando_cliente", "em_revisao"]);

const QUICK = [
  { to: "/cliente/biblioteca", title: "Minha Biblioteca", text: "Livros, e-books e conteúdos", icon: BookOpen },
  { to: "/cliente/treinamentos", title: "Treinamentos", text: "Módulos, materiais e fórum", icon: GraduationCap },
  { to: "/cliente/agenda", title: "Minha agenda", text: "Próximos encontros e sessões", icon: CalendarDays },
  { to: "/cliente/pedidos", title: "Meus pedidos", text: "Acompanhe compras e serviços", icon: ClipboardList },
  { to: "/cliente/treinamentos", title: "Fórum e comentários", text: "Converse com a equipe", icon: MessageCircle },
] as const;

const SERVICE_QUICK = [
  { to: "/cliente/contratar", title: "Contratar e agendar", text: "Escolha o serviço, profissional, data e horário", icon: ShoppingBag, featured: true },
  { to: "/cliente/agenda", title: "Minha agenda", text: "Veja seus próximos agendamentos", icon: CalendarDays },
  { to: "/cliente/sessoes", title: "Meus atendimentos", text: "Acompanhe seus atendimentos e sessões", icon: ClipboardList },
  { to: "/cliente/perfil", title: "Meus dados", text: "Confira e mantenha seus dados atualizados", icon: UserRound },
] as const;

const accountCopy = {
  "pt": {
    "loading": "Carregando…",
    "loadError": "Não foi possível carregar seus dados.",
    "hello": "Olá, {name}",
    "account": "Acesse seus cursos, pedidos e atendimentos.",
    "serviceArea": "Agende e acompanhe seus atendimentos.",
    "today": "O que você precisa fazer hoje?",
    "book": "Contratar e agendar",
    "agenda": "Ver minha agenda",
    "quick": "Acessos rápidos",
    "open": "Pedidos em andamento",
    "waiting": "Aguardando você",
    "approvals": "Entregas para aprovar",
    "notifications": "Notificações",
    "notice": "Aviso do Grupo LDR Essence",
    "noNotifications": "Nenhuma notificação nova.",
    "continue": "Continue de onde parou",
    "continueButton": "Continuar",
    "yourCourse": "Seu curso",
    "continueLibrary": "Abrir minha biblioteca",
    "completed": "concluído",
    "services": "Seus atendimentos",
    "servicesHelp": "Veja os próximos horários e os créditos disponíveis na sua agenda.",
    "academy": "Ecossistema LDR Academy",
    "academyHelp": "Acesse cursos, Biblioteca, Rede Acadêmica, carreira, vagas gratuitas e projetos do ecossistema.",
    "next": "Próximo encontro",
    "join": "Entrar no encontro",
    "noSession": "Nenhum encontro ao vivo agendado no momento.",
    "help": "Precisa de ajuda?",
    "helpText": "Fale com a equipe pelo suporte oficial.",
    "recent": "Pedidos recentes",
    "noOrder": "Nenhum pedido ainda",
    "noOrderText": "Quando houver um pedido, ele aparecerá aqui."
  },
  "en": {
    "loading": "Loading…",
    "loadError": "We could not load your account.",
    "hello": "Hello, {name}",
    "account": "Find your courses, orders and appointments.",
    "serviceArea": "Book and manage your appointments.",
    "today": "What would you like to do today?",
    "book": "Book a service",
    "agenda": "View my schedule",
    "quick": "Quick links",
    "open": "Orders in progress",
    "waiting": "Waiting for you",
    "approvals": "Deliveries to approve",
    "notifications": "Notifications",
    "notice": "Message from LDR Essence",
    "noNotifications": "No new notifications.",
    "continue": "Pick up where you left off",
    "continueButton": "Continue",
    "yourCourse": "Your course",
    "continueLibrary": "Open my library",
    "completed": "complete",
    "services": "Your appointments",
    "servicesHelp": "Check upcoming times and available credits in your schedule.",
    "academy": "LDR Academy ecosystem",
    "academyHelp": "Find courses, the Library, Academic Network, jobs and projects.",
    "next": "Next live session",
    "join": "Join session",
    "noSession": "No live sessions are scheduled.",
    "help": "Need help?",
    "helpText": "Contact our team through official support.",
    "recent": "Recent orders",
    "noOrder": "No orders yet",
    "noOrderText": "New orders will appear here."
  },
  "fr": {
    "loading": "Chargement…",
    "loadError": "Impossible de charger votre espace.",
    "hello": "Bonjour, {name}",
    "account": "Accédez à vos cours, commandes et rendez-vous.",
    "serviceArea": "Prenez et gérez vos rendez-vous.",
    "today": "Que souhaitez-vous faire aujourd’hui ?",
    "book": "Réserver un service",
    "agenda": "Voir mon agenda",
    "quick": "Accès rapides",
    "open": "Commandes en cours",
    "waiting": "En attente de votre réponse",
    "approvals": "Livraisons à approuver",
    "notifications": "Notifications",
    "notice": "Message de LDR Essence",
    "noNotifications": "Aucune nouvelle notification.",
    "continue": "Reprenez là où vous en étiez",
    "continueButton": "Continuer",
    "yourCourse": "Votre cours",
    "continueLibrary": "Ouvrir ma bibliothèque",
    "completed": "terminé",
    "services": "Vos rendez-vous",
    "servicesHelp": "Consultez les prochains créneaux et crédits disponibles dans votre agenda.",
    "academy": "Écosystème LDR Academy",
    "academyHelp": "Retrouvez les cours, la Bibliothèque, le Réseau académique, les offres d’emploi et les projets.",
    "next": "Prochaine séance",
    "join": "Rejoindre la séance",
    "noSession": "Aucune séance en direct n’est prévue.",
    "help": "Besoin d’aide ?",
    "helpText": "Contactez notre équipe via l’assistance officielle.",
    "recent": "Commandes récentes",
    "noOrder": "Aucune commande",
    "noOrderText": "Vos nouvelles commandes apparaîtront ici."
  },
  "es": {
    "loading": "Cargando…",
    "loadError": "No se pudo cargar tu cuenta.",
    "hello": "Hola, {name}",
    "account": "Accede a tus cursos, pedidos y citas.",
    "serviceArea": "Reserva y gestiona tus citas.",
    "today": "¿Qué quieres hacer hoy?",
    "book": "Contratar y reservar",
    "agenda": "Ver mi agenda",
    "quick": "Accesos rápidos",
    "open": "Pedidos en curso",
    "waiting": "En espera de tu respuesta",
    "approvals": "Entregas por aprobar",
    "notifications": "Notificaciones",
    "notice": "Aviso de LDR Essence",
    "noNotifications": "No hay notificaciones nuevas.",
    "continue": "Continúa donde lo dejaste",
    "continueButton": "Continuar",
    "yourCourse": "Tu curso",
    "continueLibrary": "Abrir mi biblioteca",
    "completed": "completado",
    "services": "Tus citas",
    "servicesHelp": "Consulta los próximos horarios y los créditos disponibles en tu agenda.",
    "academy": "Ecosistema LDR Academy",
    "academyHelp": "Encuentra cursos, la Biblioteca, la Red Académica, vacantes y proyectos.",
    "next": "Próxima sesión",
    "join": "Unirse a la sesión",
    "noSession": "No hay sesiones en directo programadas.",
    "help": "¿Necesitas ayuda?",
    "helpText": "Contacta con nuestro equipo a través del soporte oficial.",
    "recent": "Pedidos recientes",
    "noOrder": "Todavía no hay pedidos",
    "noOrderText": "Tus pedidos aparecerán aquí."
  }
} as const;

const quickTranslations = {
  en: {
    study: [["My library","Books and digital content"],["Training","Modules, materials and forums"],["My schedule","Upcoming meetings and sessions"],["My orders","Track purchases and services"],["Forums and comments","Talk to the team"]],
    services: [["Book a service","Choose a service, professional and time"],["My schedule","See upcoming appointments"],["My appointments","Track sessions and appointments"],["My details","Keep your profile up to date"]],
  },
  fr: {
    study: [["Ma bibliothèque","Livres et contenus numériques"],["Formations","Modules, supports et forums"],["Mon agenda","Prochains rendez-vous et séances"],["Mes commandes","Suivez vos achats et services"],["Forums et commentaires","Échangez avec l’équipe"]],
    services: [["Réserver un service","Choisissez un service, un professionnel et un créneau"],["Mon agenda","Consultez les prochains rendez-vous"],["Mes rendez-vous","Suivez vos séances et rendez-vous"],["Mes informations","Tenez votre profil à jour"]],
  },
  es: {
    study: [["Mi biblioteca","Libros y contenidos digitales"],["Formaciones","Módulos, materiales y foros"],["Mi agenda","Próximas citas y sesiones"],["Mis pedidos","Sigue tus compras y servicios"],["Foros y comentarios","Habla con el equipo"]],
    services: [["Reservar un servicio","Elige servicio, profesional y horario"],["Mi agenda","Consulta tus próximas citas"],["Mis citas","Sigue tus sesiones y citas"],["Mis datos","Mantén tu perfil actualizado"]],
  },
} as const;

function ClientHome() {
  const { locale } = useI18n();
  const t = accountCopy[locale];
  const shortcuts = locale === "pt" ? undefined : quickTranslations[locale];
  const { data, isLoading } = useClientOverview();
  const learningFn = useServerFn(clientLearningHub);
  const notificationsFn = useServerFn(portalNotifications);
  const { data: learning } = useQuery({ queryKey: ["client-learning-hub"], queryFn: () => learningFn({}) });
  const { data: notifications } = useQuery({ queryKey: ["portal-notifications-client"], queryFn: () => notificationsFn({}) });
  const [servicePortal, setServicePortal] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setServicePortal(/^portal\.ldrrhestrategia\.com$/i.test(window.location.hostname));
    }
  }, []);

  if (isLoading) return <p className="text-sm text-muted-foreground">{t.loading}</p>;
  if (!data) return <p className="text-sm text-muted-foreground">{t.loadError}</p>;

  const openOrders = data.orders.filter((o) => OPEN_ORDER.has(o.status));
  const waitingClient = data.orders.filter((o) => o.status === "aguardando_cliente");
  const pendingApproval = data.deliveries.filter((d) => d.needs_client_approval && (d.status === "entregue" || d.status === "em_revisao"));
  const progress = learning?.progress?.slice().sort((a:any,b:any)=>new Date(b.updated_at).getTime()-new Date(a.updated_at).getTime())[0];
  const lastCourse = progress ? academyUnifiedCatalog(locale).find(item => item.key === progress.product_key) : undefined;
  const legacyCourse = progress && !lastCourse ? academyLegacyFreeCourses(locale).find(item => item.key === progress.product_key) : undefined;
  const freeCourse = progress && !lastCourse && !legacyCourse
    ? ACADEMY_FREE_COURSES.find(item => item.productKey === progress.product_key)
    : undefined;
  const continueHref = lastCourse?.learnerPath ?? legacyCourse?.href ??
    (freeCourse ? `/cliente/cursos/academy/${freeCourse.slug}` : null);
  const continueTitle = lastCourse?.title ?? legacyCourse?.title ?? freeCourse?.name[locale] ??
    (progress?.product_key === "ebook_coragem_comecar" ? "A Coragem de Começar" : t.yourCourse);
  const nextLive = learning?.sessions?.find((s:any)=>new Date(s.starts_at)>=new Date());

  if (servicePortal) {
    return <div className="space-y-6">
      <PageHeader title={t.hello.replace("{name}", data.customer.fullName.split(" ")[0] ?? "")} subtitle={t.serviceArea} />

      <section className="rounded-2xl border border-primary/25 bg-primary/5 p-5">
        <p className="text-xs font-bold uppercase tracking-[.16em] text-primary">{t.services}</p>
        <h2 className="mt-1 font-serif text-2xl">{t.today}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t.servicesHelp}</p>
        <div className="mt-4 flex flex-wrap gap-2"><Link to="/cliente/contratar" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground">{t.book}</Link><Link to="/cliente/agenda" className="rounded-xl border border-primary px-4 py-2.5 text-sm font-bold text-primary">{t.agenda}</Link></div>
      </section>

      <section><h2 className="mb-3 font-serif text-xl">{t.quick}</h2><div className="grid gap-3 sm:grid-cols-2">{SERVICE_QUICK.map((item,index)=>{const Icon=item.icon;const [title,detail]=shortcuts?.services[index]??[item.title,item.text];return <Link key={item.title} to={item.to} className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${"featured" in item && item.featured ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}><Icon className="h-6 w-6"/><h3 className="mt-3 font-bold">{title}</h3><p className={`mt-1 text-sm ${"featured" in item && item.featured ? "opacity-85" : "text-muted-foreground"}`}>{detail}</p></Link>})}</div></section>

      <div className="grid gap-3 sm:grid-cols-2"><StatCard label={t.open} value={openOrders.length} tone="info"/><StatCard label={t.waiting} value={waitingClient.length} tone="gold"/></div>

      <section className="s8-card"><div className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary"/><h2 className="font-serif text-xl">{t.notifications}</h2></div><div className="mt-3 space-y-2">{(notifications as any[] | undefined)?.length ? (notifications as any[]).slice(0,6).map(n=><div key={n.id} className="rounded-xl border bg-card p-3"><p className="text-sm font-bold">{n.subject || t.notice}</p><p className="mt-1 text-sm text-muted-foreground">{n.body}</p></div>) : <p className="text-sm text-muted-foreground">{t.noNotifications}</p>}</div></section>
    </div>;
  }

  return <div className="space-y-6">
    <PageHeader title={t.hello.replace("{name}", data.customer.fullName.split(" ")[0] ?? "")} subtitle={t.account} />

    {progress ? <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5"><div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-primary">{t.continue}</p><h2 className="mt-1 font-serif text-2xl">{continueTitle}</h2><p className="mt-1 text-sm text-muted-foreground">{progress.progress_percent}% {t.completed}</p><div className="mt-3 h-2 max-w-md overflow-hidden rounded-full bg-border"><div className="h-full bg-primary" style={{ width: `${progress.progress_percent}%` }} /></div></div><a href={continueHref ?? "/cliente/biblioteca"} className="ldr-home-button ldr-home-button-primary"><PlayCircle aria-hidden="true" size={16} />{continueHref ? t.continueButton : t.continueLibrary}</a></div></section> : null}

    <section className="rounded-2xl border border-primary/25 bg-primary/5 p-5">
      <p className="text-xs font-bold uppercase tracking-[.16em] text-primary">{t.services}</p>
      <h2 className="mt-1 font-serif text-2xl">{t.today}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{t.servicesHelp}</p>
      <div className="mt-4 flex flex-wrap gap-2"><Link to="/cliente/agenda" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground">{t.agenda}</Link><Link to="/cliente/contratar" className="rounded-xl border border-primary px-4 py-2.5 text-sm font-bold text-primary">{t.book}</Link></div>
    </section>

    <section><h2 className="mb-3 font-serif text-xl">{t.quick}</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><Link data-card="ecosystem-academy-ldr" to="/ecossistema" className="rounded-2xl border border-primary/25 bg-primary/5 p-5 text-foreground transition hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"><BookOpen className="h-6 w-6 text-primary"/><h3 className="mt-3 font-bold">{t.academy}</h3><p className="mt-1 text-sm text-muted-foreground">{t.academyHelp}</p></Link>{QUICK.map((item,index)=>{const Icon=item.icon;const [title,detail]=shortcuts?.study[index]??[item.title,item.text];return <Link key={item.title} to={item.to} className={`rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${"featured" in item && item.featured ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}><Icon className="h-6 w-6"/><h3 className="mt-3 font-bold">{title}</h3><p className={`mt-1 text-sm ${"featured" in item && item.featured ? "opacity-85" : "text-muted-foreground"}`}>{detail}</p></Link>})}</div></section>

    <div className="grid gap-3 sm:grid-cols-3"><StatCard label={t.open} value={openOrders.length} tone="info"/><StatCard label={t.waiting} value={waitingClient.length} tone="gold"/><StatCard label={t.approvals} value={pendingApproval.length} tone="gold"/></div>

    <section className="grid gap-4 lg:grid-cols-2"><div className="s8-card"><h2 className="font-serif text-xl">{t.next}</h2>{nextLive ? <div className="mt-3"><p className="font-semibold">{nextLive.title}</p><p className="text-sm text-muted-foreground">{new Date(nextLive.starts_at).toLocaleString(locale)}</p>{nextLive.meeting_url?<a href={nextLive.meeting_url} target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground">{t.join}</a>:null}</div> : <p className="mt-2 text-sm text-muted-foreground">{t.noSession}</p>}</div><div className="s8-card"><h2 className="font-serif text-xl">{t.help}</h2><p className="mt-2 text-sm text-muted-foreground">{t.helpText}</p></div></section>

    <section className="s8-card"><div className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary"/><h2 className="font-serif text-xl">{t.notifications}</h2></div><div className="mt-3 space-y-2">{(notifications as any[] | undefined)?.length ? (notifications as any[]).slice(0,6).map(n=><div key={n.id} className="rounded-xl border bg-card p-3"><p className="text-sm font-bold">{n.subject || t.notice}</p><p className="mt-1 text-sm text-muted-foreground">{n.body}</p></div>) : <p className="text-sm text-muted-foreground">{t.noNotifications}</p>}</div></section>

    <section><h2 className="mb-2 font-serif text-xl">{t.recent}</h2>{data.orders.length ? <div className="grid gap-2">{data.orders.slice(0,4).map(o=><Link key={o.id} to="/cliente/pedido/$orderId" params={{orderId:o.id}} className="s8-card !p-4 block hover:bg-accent"><p className="font-semibold text-primary">{o.title}</p><p className="text-xs text-muted-foreground">{o.order_number}</p></Link>)}</div> : <EmptyState title={t.noOrder} description={t.noOrderText}/>}</section>
  </div>;
}
