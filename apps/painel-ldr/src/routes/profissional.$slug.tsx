import type { SearchSchemaInput } from "@tanstack/react-router";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  Clock3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Languages,
  MapPin,
  MessageCircle,
  Monitor,
  PlayCircle,
  ShieldCheck,
  Star,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { ProfessionalVideo } from "@/components/ProfessionalVideo";
import { LanguageSelect, useI18n } from "@/lib/i18n";
import { marketplaceBookingCheckout } from "@/lib/professional-network.functions";
import {
  enhancedPublicProfessional,
  professionalReviewCreate,
} from "@/lib/professional-social.functions";

export const Route = createFileRoute("/profissional/$slug")({
  validateSearch: (search: {source?:unknown;service?:unknown} & SearchSchemaInput) => ({ source: search["source"] === "social_clinic" ? "social_clinic" as const : undefined, service: typeof search["service"] === "string" ? search["service"] : undefined }),
  loader: ({ params }) => enhancedPublicProfessional({ data: { slug: params.slug } }),
  head: ({ loaderData, params }) => {
    const p = (loaderData as any)?.profile;
    const name = p?.display_name || params.slug.replace(/-/g, " ");
    return {
      meta: [
        {
          title: p?.professional_title
            ? `${name} — ${p.professional_title} | Rede LDR`
            : `${name} | Rede LDR`,
        },
        {
          name: "description",
          content: String(
            p?.profile_headline || p?.about || "Perfil profissional na Rede LDR",
          ).slice(0, 155),
        },
        { name: "robots", content: "index,follow" },
      ],
    };
  },
  component: Page,
});
type AnyRow = Record<string, any>;
const COPY = {
  pt: {
    back: "Voltar ao diretório",
    about: "Sobre",
    experience: "Experiência",
    education: "Formação",
    specialties: "Áreas e especialidades",
    services: "Serviços",
    online: "Online",
    present: "Presencial",
    availability: "Disponibilidade",
    noAvailability:
      "Este profissional ainda não possui horários disponíveis. Fale com ele pelo chat para consultar disponibilidade.",
    book: "AGENDAR",
    chat: "FALAR NO CHAT",
    choose: "Escolha o serviço e informe um horário disponível",
    name: "Seu nome",
    email: "Seu e-mail",
    date: "Data e horário",
    pay: "CONTINUAR PARA PAGAMENTO",
    opening: "Abrindo checkout…",
    provider: "Serviço prestado por profissional da Rede LDR",
    support:
      "Agendamento e pagamento são feitos pelo site. O chat é privado para dúvidas entre cliente e profissional.",
    reviews: "Avaliações de clientes",
    verifiedReview: "Atendimento verificado",
    leave: "DEIXAR AVALIAÇÃO",
    video: "Vídeo de apresentação",
    lgbtq: "Profissional LGBTQIA+",
    reviewSent: "Avaliação enviada para moderação.",
    internationalEye: "ATUAÇÃO INTERNACIONAL",
    internationalTitle: "Atendimento e colaboração internacional",
    internationalProjects: "Aberto a projetos internacionais",
    partnerships: "Aberto a parcerias profissionais",
    internationalDisclaimer:
      "Disponibilidade internacional declarada pelo profissional e sujeita às regras profissionais, fiscais e legais aplicáveis a cada país.",
    publicReview: "Avaliação pública",
    googleReviews: "VER AVALIAÇÕES NO GOOGLE",
  },
  en: {
    back: "Back to directory",
    about: "About",
    experience: "Experience",
    education: "Education",
    specialties: "Areas and specialties",
    services: "Services",
    online: "Online",
    present: "In person",
    availability: "Availability",
    noAvailability:
      "This professional does not have available times yet. Contact them via chat to ask about availability.",
    book: "BOOK",
    chat: "PRIVATE CHAT",
    choose: "Choose a service and enter an available time",
    name: "Your name",
    email: "Your email",
    date: "Date and time",
    pay: "CONTINUE TO PAYMENT",
    opening: "Opening checkout…",
    provider: "Service provided by an LDR Network professional",
    support:
      "Booking and payment are completed on the website. Chat is private between customer and professional.",
    reviews: "Client reviews",
    verifiedReview: "Verified appointment",
    leave: "LEAVE A REVIEW",
    video: "Introduction video",
    lgbtq: "LGBTQIA+ professional",
    reviewSent: "Review sent for moderation.",
    internationalEye: "INTERNATIONAL PRACTICE",
    internationalTitle: "International service and collaboration",
    internationalProjects: "Open to international projects",
    partnerships: "Open to professional partnerships",
    internationalDisclaimer:
      "International availability is declared by the professional and remains subject to the professional, tax and legal rules applicable in each country.",
    publicReview: "Public review",
    googleReviews: "VIEW REVIEWS ON GOOGLE",
  },
  fr: {
    back: "Retour au répertoire",
    about: "À propos",
    experience: "Expérience",
    education: "Formation",
    specialties: "Domaines et spécialités",
    services: "Services",
    online: "En ligne",
    present: "Présentiel",
    availability: "Disponibilité",
    noAvailability:
      "Ce professionnel n’a pas encore de créneaux disponibles. Contactez-le par chat pour connaître ses disponibilités.",
    book: "RÉSERVER",
    chat: "CHAT PRIVÉ",
    choose: "Choisissez un service et indiquez un horaire disponible",
    name: "Votre nom",
    email: "Votre e-mail",
    date: "Date et heure",
    pay: "CONTINUER VERS LE PAIEMENT",
    opening: "Ouverture du paiement…",
    provider: "Service fourni par un professionnel du Réseau LDR",
    support:
      "Réservation et paiement se font sur le site. Le chat est privé entre client et professionnel.",
    reviews: "Avis clients",
    verifiedReview: "Rendez-vous vérifié",
    leave: "LAISSER UN AVIS",
    video: "Vidéo de présentation",
    lgbtq: "Professionnel LGBTQIA+",
    reviewSent: "Avis envoyé pour modération.",
    internationalEye: "ACTIVITÉ INTERNATIONALE",
    internationalTitle: "Accompagnement et collaboration à l’international",
    internationalProjects: "Ouvert aux projets internationaux",
    partnerships: "Ouvert aux partenariats professionnels",
    internationalDisclaimer:
      "La disponibilité internationale est déclarée par le professionnel et reste soumise aux règles professionnelles, fiscales et légales applicables dans chaque pays.",
    publicReview: "Avis public",
    googleReviews: "VOIR LES AVIS SUR GOOGLE",
  },
  es: {
    back: "Volver al directorio",
    about: "Sobre mí",
    experience: "Experiencia",
    education: "Formación",
    specialties: "Áreas y especialidades",
    services: "Servicios",
    online: "Online",
    present: "Presencial",
    availability: "Disponibilidad",
    noAvailability:
      "Este profesional todavía no tiene horarios disponibles. Habla con él por el chat para consultar disponibilidad.",
    book: "AGENDAR",
    chat: "CHAT PRIVADO",
    choose: "Elige un servicio e indica un horario disponible",
    name: "Tu nombre",
    email: "Tu correo",
    date: "Fecha y hora",
    pay: "CONTINUAR AL PAGO",
    opening: "Abriendo pago…",
    provider: "Servicio prestado por un profesional de la Red LDR",
    support:
      "La reserva y el pago se realizan en el sitio. El chat es privado entre cliente y profesional.",
    reviews: "Opiniones de clientes",
    verifiedReview: "Atención verificada",
    leave: "DEJAR OPINIÓN",
    video: "Vídeo de presentación",
    lgbtq: "Profesional LGBTQIA+",
    reviewSent: "Opinión enviada para moderación.",
    internationalEye: "ACTUACIÓN INTERNACIONAL",
    internationalTitle: "Atención y colaboración internacional",
    internationalProjects: "Disponible para proyectos internacionales",
    partnerships: "Disponible para colaboraciones profesionales",
    internationalDisclaimer:
      "La disponibilidad internacional es declarada por el profesional y está sujeta a las normas profesionales, fiscales y legales aplicables en cada país.",
    publicReview: "Opinión pública",
    googleReviews: "VER OPINIONES EN GOOGLE",
  },
} as const;

const REVIEW_TRANSLATIONS: Record<string, { en: string; fr: string; es: string }> = {
  "Ana|2023-04-14": { en: "Excellent professional. He welcomed me and helped me a lot during this moment.", fr: "Excellent professionnel. Il m’a accueillie et beaucoup aidée pendant cette période.", es: "Excelente profesional. Me acogió y me ayudó mucho en este momento." },
  "Elizabeth|2023-08-01": { en: "Very friendly and attentive! I’m really enjoying my sessions with Luciano!", fr: "Très sympathique et attentionné ! J’apprécie beaucoup mes séances avec Luciano !", es: "¡Muy simpático y atento! ¡Me están gustando mucho mis sesiones con Luciano!" },
  "Madalena|2023-03-20": { en: "A professional with excellent listening skills who helped me a great deal.", fr: "Un professionnel doté d’une excellente qualité d’écoute, qui m’a beaucoup aidée.", es: "Un profesional con una escucha excelente que me ayudó muchísimo." },
  "Livian|2023-07-04": { en: "I felt very comfortable from the very first session. I highly recommend him.", fr: "Je me suis sentie très à l’aise dès la première séance. Je le recommande vivement.", es: "Me sentí muy cómoda desde la primera sesión. Lo recomiendo muchísimo." },
  "Murilo|2023-12-18": { en: "A great first session. I felt welcomed; he is an excellent professional.", fr: "Une excellente première séance. Je me suis senti accueilli ; c’est un excellent professionnel.", es: "Una excelente primera sesión. Me sentí acogido; es un profesional excelente." },
  "Marcello|2023-09-03": { en: "Very attentive during the first appointment!", fr: "Très attentionné lors de la première consultation !", es: "¡Muy atento durante la primera consulta!" },
  "Jose|2023-09-14": { en: "Luciano was extremely attentive, asked relevant questions from beginning to end of the session, and has incredible active-listening skills.", fr: "Luciano a été extrêmement attentionné, a posé des questions pertinentes du début à la fin de la séance et possède une remarquable écoute active.", es: "Luciano fue extremadamente atento, hizo preguntas pertinentes de principio a fin de la sesión y tiene una capacidad de escucha activa increíble." },
  "Jenifer|2023-10-19": { en: "Great professional. He knew how to listen to me and helps me with my concerns. I highly recommend him!", fr: "Excellent professionnel. Il a su m’écouter et m’aide à travailler sur mes difficultés. Je le recommande vivement !", es: "Excelente profesional. Supo escucharme y me ayuda con mis dificultades. ¡Lo recomiendo muchísimo!" },
  "Haroldo|2023-11-01": { en: "Very attentive when it comes to mental well-being.", fr: "Très attentionné en matière de bien-être mental.", es: "Muy atento al bienestar mental." },
  "Bianca|2023-02-15": { en: "Wonderful! Luciano is caring for my mother and has been wonderful with her. An excellent professional!", fr: "Merveilleux ! Luciano accompagne ma mère et a été formidable avec elle. Un excellent professionnel !", es: "¡Maravilloso! Luciano está acompañando a mi madre y ha sido maravilloso con ella. ¡Un excelente profesional!" },
  "Gabriel|2023-07-18": { en: "Besides being a great professional, Luciano makes a point of ensuring that you feel well and comfortable during your sessions. He seeks to understand your concerns and help you find a way forward.", fr: "En plus d’être un excellent professionnel, Luciano veille à ce que vous vous sentiez bien et à l’aise pendant les séances. Il cherche à comprendre vos difficultés et à vous aider à trouver une voie possible.", es: "Además de ser un excelente profesional, Luciano procura que te sientas bien y cómodo durante las sesiones. Busca comprender tus dificultades y ayudarte a encontrar un camino posible." },
  "Luan|2023-02-08": { en: "A kind person with wonderful energy!", fr: "Une belle personne avec une énergie merveilleuse !", es: "¡Una gran persona, con una energía maravillosa!" },
  "Thaísa|2023-02-02": { en: "He is helping me get to know myself better, and I’m loving his work.", fr: "Il m’aide à mieux me connaître et j’apprécie beaucoup son travail.", es: "Me está ayudando a conocerme mejor y me encanta su trabajo." },
  "Jessica|2025-07-15": { en: "Luciano was and continues to be a remarkable discovery in my life. Situations and feelings that were often unclear to me become understandable, and together we are able to build a new story.", fr: "Luciano a été et reste une très belle rencontre dans ma vie. Des situations et des sentiments souvent obscurs pour moi deviennent compréhensibles et, ensemble, nous parvenons à construire une nouvelle histoire.", es: "Luciano fue y sigue siendo un gran hallazgo en mi vida. Situaciones y sentimientos que muchas veces eran confusos para mí se vuelven comprensibles y, juntos, logramos construir una nueva historia." },
  "Diego|2024-01-05": { en: "Great! We were able to make very good progress in 50 minutes.", fr: "Très bien ! Nous avons pu avancer efficacement en 50 minutes.", es: "¡Excelente! Pudimos avanzar muy bien en 50 minutos." },
};

function reviewText(r: AnyRow, locale: string) {
  if (locale === "pt") return r["body"];
  const key = `${String(r["reviewer_name"] || "")}|${String(r["review_date"] || "")}`;
  return REVIEW_TRANSLATIONS[key]?.[locale as "en" | "fr" | "es"] || r["body"];
}

function money(c: number | null, currency: string | null, locale: string) {
  if (c == null || !currency) return "—";
  return new Intl.NumberFormat(locale === "pt" ? "pt-BR" : locale, {
    style: "currency",
    currency,
  }).format(c / 100);
}
function Page() {
  const { slug } = Route.useParams();
  const search = Route.useSearch();
  const data = Route.useLoaderData() as any;
  const { locale } = useI18n();
  const c = COPY[locale];
  const checkout = useServerFn(marketplaceBookingCheckout);
  const createReview = useServerFn(professionalReviewCreate);
  const [selected, setSelected] = useState(search.service || "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [calendarMonth, setCalendarMonth] = useState(() => { const d=new Date(); return new Date(d.getFullYear(),d.getMonth(),1); });
  const [selectedDay, setSelectedDay] = useState("");
  const [mode, setMode] = useState<"online" | "in_person">("online");
  const [busy, setBusy] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  if (!data)
    return (
      <div className="min-h-screen grid place-items-center p-6">
        <div className="text-center">
          <h1 className="font-serif text-3xl">{{pt:"Perfil não disponível",en:"Profile unavailable",fr:"Profil indisponible",es:"Perfil no disponible"}[locale]}</h1>
          <Link to="/profissionais" className="mt-4 inline-block underline">
            {c.back}
          </Link>
        </div>
      </div>
    );
  const p = data.profile;
  const services = (data.services ?? []) as AnyRow[];
  const reviews = (data.reviews ?? []) as AnyRow[];
  const service = services.find((s) => s["id"] === selected);
  const baseDisplayedPrice = (s: AnyRow) => search.source === "social_clinic" && s["available_for_social"] ? (String(s["currency"]).toUpperCase() === "BRL" ? 8000 : String(s["currency"]).toUpperCase() === "EUR" ? 3000 : s["price_cents"]) : s["price_cents"];
  const oneDiscount = search.source === "social_clinic" ? 0 : Number(data.ldrOneBenefit?.discountPercent || 0);
  const displayedPrice = (s: AnyRow) => { const base=baseDisplayedPrice(s); return base == null ? base : Math.max(0, Math.round(Number(base)*(100-oneDiscount)/100)); };
  const rules = ((data.availability ?? []) as AnyRow[]).filter(
    (r) => !selected || !r["professional_service_id"] || r["professional_service_id"] === selected,
  );
  const busySlots = (data.busy ?? []) as AnyRow[];
  const dateKey = (d: Date) => [d.getFullYear(), String(d.getMonth()+1).padStart(2,"0"), String(d.getDate()).padStart(2,"0")].join("-");
  const slotsForDay = (day: Date) => {
    if (!service) return [] as { label:string; value:string }[];
    const out:{label:string;value:string}[]=[];
    const dayRules=rules.filter((r:any)=>Number(r.weekday)===day.getDay() && (!r.effective_from || dateKey(day)>=String(r.effective_from)) && (!r.effective_until || dateKey(day)<=String(r.effective_until)));
    for(const r of dayRules){
      const [sh,sm]=String(r["start_time"]).split(":").map(Number), [eh,em]=String(r["end_time"]).split(":").map(Number);
      if(sh===undefined||sm===undefined||eh===undefined||em===undefined||![sh,sm,eh,em].every(Number.isFinite))continue;
      const step=Math.max(5,Number(r["slot_interval_minutes"]||service["duration_minutes"]||30));
      let mins=sh*60+sm, endMins=eh*60+em;
      while(mins+Number(service["duration_minutes"])<=endMins){
        const start=new Date(day.getFullYear(),day.getMonth(),day.getDate(),Math.floor(mins/60),mins%60);
        const finish=new Date(start.getTime()+Number(service["duration_minutes"])*60000);
        const blocked=busySlots.some((b:any)=>new Date(b.starts_at)<finish && new Date(b.ends_at)>start);
        if(start.getTime()>Date.now()+5*60000 && !blocked) out.push({label:start.toLocaleTimeString(locale==="pt"?"pt-BR":locale,{hour:"2-digit",minute:"2-digit"}),value:start.toISOString()});
        mins+=step;
      }
    }
    return out.filter((v,i,a)=>a.findIndex(x=>x.value===v.value)===i).sort((a,b)=>a.value.localeCompare(b.value));
  };
  const calendarDays = useMemo(() => {
    const first=new Date(calendarMonth.getFullYear(),calendarMonth.getMonth(),1);
    const start=new Date(first); start.setDate(1-first.getDay());
    return Array.from({length:42},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return d;});
  },[calendarMonth]);
  const selectedDateObj = selectedDay ? new Date(selectedDay+"T12:00:00") : null;
  const availableSlots = selectedDateObj ? slotsForDay(selectedDateObj) : [];
  useEffect(() => {
    if (service) { setMode(service["modality"] === "in_person" ? "in_person" : "online"); setDate(""); setSelectedDay(""); }
  }, [service]);
  const avg = reviews.length
    ? reviews.reduce((s, r) => s + Number(r["rating"] || 0), 0) / reviews.length
    : 0;
  async function pay() {
    if (!service || !date) {
      toast.error(c.choose);
      return;
    }
    setBusy(true);
    try {
      const r = await checkout({
        data: {
          profileSlug: slug,
          serviceId: service["id"],
          startAt: new Date(date).toISOString(),
          customerName: name,
          customerEmail: email,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Brussels",
          modality: mode,
          clientSource: search.source === "social_clinic" ? "social_clinic" : "professional_direct",
        },
      });
      location.assign(r.url);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Não foi possível abrir o checkout.");
      setBusy(false);
    }
  }
  async function sendReview() {
    setBusy(true);
    try {
      const r = await createReview({ data: { profileSlug: slug, rating, body: review } });
      toast.success(r.message || c.reviewSent);
      setReview("");
      setReviewOpen(false);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Não foi possível enviar a avaliação.");
    } finally {
      setBusy(false);
    }
  }
  function goToBooking() {
    const first = service || services.find((s) => s["booking_enabled"]) || services[0];
    if (!selected && first) setSelected(first["id"]);
    requestAnimationFrame(() => {
      const target = document.getElementById("agendar");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      target?.focus({ preventScroll: true });
    });
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link to="/profissionais" className="text-sm font-bold">
            ← {c.back}
          </Link>
          <LanguageSelect />
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <section className="overflow-hidden rounded-3xl border bg-card">
          <div className="grid items-start gap-6 p-5 sm:p-6 lg:grid-cols-[220px_1fr] lg:gap-8">
            <div className="mx-auto aspect-square w-full max-w-[220px] overflow-hidden rounded-2xl bg-muted lg:mx-0">
              {p.photo_url ? (
                <img
                  src={p.photo_url}
                  alt={p.display_name}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="grid h-full place-items-center">
                  <UserRound className="h-20 w-20 text-primary" />
                </div>
              )}
            </div>
            <div className="min-w-0 py-1 sm:py-2">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div className="min-w-0">
                  <h1 className="break-words font-serif text-3xl leading-tight sm:text-4xl">{p.display_name}</h1>
                  <p className="mt-2 text-lg font-black leading-snug text-primary sm:text-xl">{p.professional_title}</p>
                  {p.profile_headline ? (
                    <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                      {p.profile_headline}
                    </p>
                  ) : null}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.identity_verified ? (
                      <Badge
                        text="Identidade verificada"
                        icon={<BadgeCheck className="h-3 w-3" />}
                      />
                    ) : null}
                    {p.documents_verified ? (
                      <Badge
                        text="Documentos verificados"
                        icon={<ShieldCheck className="h-3 w-3" />}
                      />
                    ) : null}
                    {p.profile_verified ? <Badge text="Perfil verificado" /> : null}
                    {p.lgbtq_public ? <Badge text={c.lgbtq} /> : null}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <span>
                      <MapPin className="mr-1 inline h-4 w-4" />
                      {p.public_region || `${p.city ?? ""} ${p.country_code}`}
                    </span>
                    <span>
                      <Languages className="mr-1 inline h-4 w-4" />
                      {(p.languages ?? []).map((x: string) => x.toUpperCase()).join(" · ")}
                    </span>
                    {p.online_enabled ? (
                      <span>
                        <Monitor className="mr-1 inline h-4 w-4" />
                        {c.online}
                      </span>
                    ) : null}
                    {p.in_person_enabled ? (
                      <span>
                        <Globe2 className="mr-1 inline h-4 w-4" />
                        {c.present}
                      </span>
                    ) : null}
                    {reviews.length ? (
                      <span>
                        <Star className="mr-1 inline h-4 w-4" />
                        {avg.toFixed(1)} · {reviews.length}
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="grid gap-2">
                  <button
                    type="button"
                    onClick={goToBooking}
                    className="rounded-xl bg-primary px-5 py-3 text-center font-black text-primary-foreground"
                  >
                    {c.book}
                  </button>
                  <Link
                    to="/mensagens-profissionais"
                    search={{ profissional: slug }}
                    className="rounded-xl border border-primary px-5 py-3 text-center font-black text-primary"
                  >
                    <MessageCircle className="mr-1 inline h-4 w-4" />
                    {c.chat}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-6">
            {p.intro_video_url ? (
              <section className="rounded-3xl border bg-card p-6">
                <h2 className="flex items-center gap-2 font-serif text-2xl">
                  <PlayCircle className="h-5 w-5 text-primary" />
                  {c.video}
                </h2>
                <ProfessionalVideo src={p.intro_video_url} className="mt-4 aspect-video w-full rounded-2xl bg-black" />
              </section>
            ) : null}
            <section className="rounded-3xl border bg-card p-6">
              <h2 className="font-serif text-2xl">{c.about}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{p.about || "—"}</p>
            </section>
            <section className="grid gap-4 sm:grid-cols-2">
              <Info title={c.experience} text={p.experience_summary} />
              <Info title={c.education} text={p.education_summary} />
            </section>
            <section className="rounded-3xl border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-black uppercase tracking-[.16em] text-primary">
                    {c.internationalEye}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl">{c.internationalTitle}</h2>
                </div>
                <Globe2 className="h-6 w-6 text-primary" />
              </div>
              {(p.operating_countries ?? []).length ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.operating_countries.map((x: string) => (
                    <span
                      key={x}
                      className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-bold"
                    >
                      {x}
                    </span>
                  ))}
                </div>
              ) : null}
              {p.international_positioning ? (
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {p.international_positioning}
                </p>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {p.open_to_international_projects ? <Badge text={c.internationalProjects} /> : null}
                {p.open_to_partnerships ? <Badge text={c.partnerships} /> : null}
              </div>
              <p className="mt-4 text-xs leading-5 text-muted-foreground">
                {c.internationalDisclaimer}
              </p>
            </section>
            {p.show_passport_badge && data.passport ? (
              <section className="rounded-3xl border bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[.16em] text-primary">
                      PASSAPORTE PROFISSIONAL LDR
                    </p>
                    <h2 className="mt-1 font-serif text-2xl">
                      Perfil {data.passport.score}% completo
                    </h2>
                  </div>
                  <span className="rounded-full bg-primary px-3 py-1 text-sm font-black text-primary-foreground">
                    {data.passport.score}%
                  </span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full bg-primary" style={{ width: `${data.passport.score}%` }} />
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {Object.entries(data.passport.items).map(([k, v]) => (
                    <div key={k} className="flex items-center gap-2 text-sm">
                      <span className={v ? "text-primary" : "text-muted-foreground"}>
                        {v ? "✓" : "○"}
                      </span>
                      <span>
                        {{
                          identity: "Identidade",
                          documents: "Documentos",
                          photo: "Foto",
                          video: "Vídeo (opcional)",
                          languages: "Idiomas",
                          services: "Serviços",
                          availability: "Agenda",
                          international: "Atuação internacional",
                        }[k] || k}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-5 text-muted-foreground">
                  {data.passport.disclaimer}
                </p>
              </section>
            ) : null}
            <section className="rounded-3xl border bg-card p-6">
              <h2 className="font-serif text-2xl">{c.specialties}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {(p.specialties ?? []).map((s: string) => (
                  <span
                    key={s}
                    className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-bold"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </section>
            <section className="rounded-3xl border bg-card p-6">
              <h2 className="font-serif text-2xl">{c.services}</h2>
              <div className="mt-4 space-y-3">
                {services.map((s) => (
                  <button
                    key={s["id"]}
                    onClick={() => setSelected(s["id"])}
                    className={`w-full rounded-2xl border p-4 text-left ${selected === s["id"] ? "border-primary bg-primary/5" : "bg-background"}`}
                  >
                    <div className="flex flex-wrap justify-between gap-3">
                      <div>
                        <p className="font-bold">{s["name"]}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{s["description"]}</p>
                        <p className="mt-2 text-xs">
                          <Clock3 className="mr-1 inline h-3 w-3" />
                          {s["duration_minutes"]} min ·{" "}
                          {s["modality"] === "online"
                            ? c.online
                            : s["modality"] === "in_person"
                              ? c.present
                              : `${c.online} / ${c.present}`}
                        </p>
                      </div>
                      <strong>{money(displayedPrice(s), s["currency"], locale)}</strong>
                    </div>
                  </button>
                ))}
              </div>
            </section>
            <section className="rounded-3xl border bg-card p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-serif text-2xl">{c.reviews}</h2>
              {p.google_reviews_url ? (
                <a href={p.google_reviews_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 rounded-xl border border-primary px-4 py-2 text-sm font-black text-primary">
                  <Star className="h-4 w-4" />
                  {c.googleReviews}
                </a>
              ) : null}
                  <p className="mt-1 text-sm text-muted-foreground">
                    {reviews.length
                      ? `${avg.toFixed(1)} / 5 · ${reviews.length}`
                      : "Ainda sem avaliações publicadas."}
                  </p>
                </div>
                <button
                  onClick={() => setReviewOpen((v) => !v)}
                  className="rounded-xl border px-4 py-2 text-sm font-black"
                >
                  {c.leave}
                </button>
              </div>
              {reviewOpen ? (
                <div className="mt-4 rounded-2xl bg-muted/40 p-4">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} onClick={() => setRating(n)} aria-label={`${n} estrelas`}>
                        <Star
                          className={`h-6 w-6 ${n <= rating ? "fill-current text-primary" : "text-muted-foreground"}`}
                        />
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    maxLength={1500}
                    rows={4}
                    placeholder="Conte como foi sua experiência com respeito e objetividade."
                    className="mt-3 w-full rounded-xl border bg-background px-3 py-3 text-sm"
                  />
                  <button
                    onClick={sendReview}
                    disabled={busy || review.trim().length < 3}
                    className="mt-3 rounded-xl bg-primary px-4 py-2 font-black text-primary-foreground disabled:opacity-50"
                  >
                    ENVIAR PARA MODERAÇÃO
                  </button>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Apenas clientes autenticados com atendimento realizado podem avaliar. Avaliações
                    passam por moderação.
                  </p>
                </div>
              ) : null}
              <div className="mt-5 space-y-4">
                {reviews.map((r) => (
                  <article key={r["id"]} className="rounded-2xl border bg-background p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-black">{"★".repeat(Number(r["rating"] || 0))}</span>
                      {r["verified_booking"] ? (
                        <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-black text-primary">
                          {c.verifiedReview}
                        </span>
                      ) : null}
                      {r["external"] ? (
                        <span className="rounded-full border px-2 py-1 text-[10px] font-black text-muted-foreground">
                          {c.publicReview}
                        </span>
                      ) : null}
                    </div>
                    {r["reviewer_name"] || r["review_date"] ? (
                      <p className="mt-2 text-xs font-bold text-muted-foreground">
                        {r["reviewer_name"] || "Cliente"}
                        {r["review_date"]
                          ? ` · ${new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : locale, { dateStyle: "medium" }).format(new Date(`${r["review_date"]}T12:00:00Z`))}`
                          : ""}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm leading-6">{reviewText(r, locale)}</p>
                    {r["professional_reply"] ? (
                      <div className="mt-3 rounded-xl bg-muted p-3 text-sm">
                        <strong>Resposta do profissional</strong>
                        <p className="mt-1 text-muted-foreground">{r["professional_reply"]}</p>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </section>
          </div>
          <aside
            id="agendar"
            tabIndex={-1}
            className="scroll-mt-24 h-fit rounded-3xl border bg-card p-6 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 lg:sticky lg:top-24"
          >
            <h2 className="font-serif text-2xl">{c.book}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{service ? "Escolha uma data e depois um horário disponível." : c.choose}</p>
            {service ? (
              <>
                <div className="mt-4 rounded-xl bg-primary/5 p-4 text-sm">
                  <p className="font-bold">{service["name"]}</p>
                                    <p className="mt-1">
                    {money(displayedPrice(service), service["currency"], locale)} ·{" "}
                    {service["duration_minutes"]} min
                  </p>
                  {oneDiscount > 0 ? <div className="mt-2 rounded-lg bg-primary/10 px-3 py-2 text-xs"><p className="font-black text-primary">Benefício LDR ONE: −{oneDiscount}%</p><p className="mt-1 text-muted-foreground"><span className="line-through">{money(baseDisplayedPrice(service), service["currency"], locale)}</span> → <strong className="text-foreground">{money(displayedPrice(service), service["currency"], locale)}</strong></p></div> : search.source !== "social_clinic" ? <p className="mt-2 text-xs font-bold text-primary">Assinantes LDR ONE economizam até 10% neste serviço.</p> : null}
                </div>
                <div className="mt-5 rounded-2xl border bg-background p-3">
                  <div className="flex items-center justify-between gap-2">
                    <button type="button" onClick={()=>setCalendarMonth(new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()-1,1))} className="rounded-lg border p-2" aria-label="Mês anterior"><ChevronLeft className="h-4 w-4"/></button>
                    <div className="text-center"><p className="text-xs font-black uppercase tracking-wide text-muted-foreground">Escolha a data</p><p className="font-bold">{new Intl.DateTimeFormat(locale==="pt"?"pt-BR":locale,{month:"long",year:"numeric"}).format(calendarMonth)}</p></div>
                    <button type="button" onClick={()=>setCalendarMonth(new Date(calendarMonth.getFullYear(),calendarMonth.getMonth()+1,1))} className="rounded-lg border p-2" aria-label="Próximo mês"><ChevronRight className="h-4 w-4"/></button>
                  </div>
                  <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-muted-foreground">{["D","S","T","Q","Q","S","S"].map((x,i)=><span key={i}>{x}</span>)}</div>
                  <div className="mt-1 grid grid-cols-7 gap-1">{calendarDays.map((d)=>{const key=dateKey(d),slots=slotsForDay(d),same=d.getMonth()===calendarMonth.getMonth(),active=selectedDay===key;return <button type="button" key={key} disabled={!same||!slots.length} onClick={()=>{setSelectedDay(key);setDate("");}} className={`aspect-square rounded-lg text-sm font-bold transition ${!same?"opacity-20":!slots.length?"text-muted-foreground opacity-35":active?"bg-primary text-primary-foreground":"border bg-background hover:border-primary"}`}>{d.getDate()}</button>})}</div>
                </div>
                {selectedDateObj ? <div className="mt-4"><div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary"/><p className="text-sm font-black">{new Intl.DateTimeFormat(locale==="pt"?"pt-BR":locale,{weekday:"long",day:"2-digit",month:"long"}).format(selectedDateObj)}</p></div>{availableSlots.length?<div className="mt-3 grid grid-cols-3 gap-2">{availableSlots.map(slot=><button type="button" key={slot.value} onClick={()=>setDate(slot.value)} className={`rounded-xl border px-2 py-2.5 text-sm font-black ${date===slot.value?"border-primary bg-primary text-primary-foreground":"bg-background hover:border-primary"}`}>{slot.label}</button>)}</div>:<p className="mt-2 text-sm text-muted-foreground">Sem horários livres nesta data.</p>}</div>:null}
                {service["booking_enabled"] && rules.length ? (
                  <div className="mt-5 grid gap-3">
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={c.name}
                      className="rounded-xl border bg-background px-3 py-3 text-sm"
                    />
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      placeholder={c.email}
                      className="rounded-xl border bg-background px-3 py-3 text-sm"
                    />
{date ? <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 text-sm"><p className="text-xs font-black uppercase tracking-wide text-primary">Horário selecionado</p><p className="mt-1 font-bold">{new Intl.DateTimeFormat(locale==="pt"?"pt-BR":locale,{dateStyle:"medium",timeStyle:"short"}).format(new Date(date))}</p></div> : null}
                    {service["modality"] === "both" ? (
                      <select
                        value={mode}
                        onChange={(e) => setMode(e.target.value as any)}
                        className="rounded-xl border bg-background px-3 py-3 text-sm"
                      >
                        <option value="online">{c.online}</option>
                        <option value="in_person">{c.present}</option>
                      </select>
                    ) : null}
                    <button
                      onClick={pay}
                      disabled={busy || !date || name.trim().length < 2 || !email.includes("@")}
                      className="rounded-xl bg-primary px-4 py-3 font-black text-primary-foreground disabled:opacity-50"
                    >
                      {busy ? c.opening : c.pay}
                    </button>
                  </div>
                ) : null}
              </>
            ) : (
              <p className="mt-4 text-sm text-muted-foreground">{c.noAvailability}</p>
            )}
            <Link
              to="/mensagens-profissionais"
              search={{ profissional: slug }}
              className="mt-4 block rounded-xl border border-primary px-4 py-3 text-center font-black text-primary"
            >
              <MessageCircle className="mr-1 inline h-4 w-4" />
              {c.chat}
            </Link>
            <div className="mt-5 border-t pt-4 text-xs leading-5 text-muted-foreground">
              <p className="font-bold text-foreground">{c.provider}</p>
              <p className="mt-2">{c.support}</p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
function Badge({ text, icon }: { text: string; icon?: any }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
      {icon}
      {text}
    </span>
  );
}
function Info({ title, text }: { title: string; text?: string }) {
  return (
    <section className="rounded-3xl border bg-card p-6">
      <h2 className="font-serif text-2xl">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text || "—"}</p>
    </section>
  );
}
