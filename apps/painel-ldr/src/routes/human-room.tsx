import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { humanRoomClient, humanRoomConfigured } from "@/lib/human-room-browser";
import { LanguageSelect, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/human-room")({
  component: Page,
  head: () => ({
    meta: [
      { title: "Human Room | Ecossistema LDR" },
      { name: "description", content: "Human Room reúne pessoas em torno de uma pergunta e registra os pontos principais da conversa." },
    ],
    links: [{ rel: "canonical", href: "https://ldrecossistema.online/human-room" }],
  }),
});

type Room = { slug: string; title: string; objective: string; is_demo: boolean };

const COPY = {
  pt: {
    rooms: "Salas", profile: "Meu perfil", safety: "Segurança",
    title: "Conversas em torno de uma pergunta",
    intro: "O Human Room reúne pessoas com perspectivas diferentes para conversar. O anfitrião pode reunir os pontos principais em um Human Brief.",
    create: "Criar uma sala", explore: "Explorar salas abertas", process: "Como funciona",
    steps: [
      ["Defina a pergunta", "Comece com uma pergunta que merece uma conversa."],
      ["Reúna perspectivas", "As pessoas se candidatam com suas ideias. O anfitrião escolhe os participantes."],
      ["Converse e registre", "Os participantes conversam e deixam feedback. O anfitrião pode publicar um resumo."],
    ],
    active: "Salas ativas", editorial: "Editorial", loading: "Carregando salas…",
    empty: "Nenhuma sala pública aberta neste momento.", failed: "Não foi possível carregar as salas. Tente novamente em alguns instantes.",
  },
  en: {
    rooms: "Rooms", profile: "My profile", safety: "Safety",
    title: "Conversations around a question",
    intro: "Human Room brings people with different perspectives together. The host can collect key points from the conversation in a Human Brief.",
    create: "Create a room", explore: "Explore open rooms", process: "How it works",
    steps: [
      ["Choose a question", "Start with a question that deserves a conversation."],
      ["Bring perspectives together", "People apply with their ideas. The host selects the participants."],
      ["Discuss and document", "Participants talk and share feedback. The host can publish a summary."],
    ],
    active: "Active rooms", editorial: "Editorial", loading: "Loading rooms…",
    empty: "There are no open public rooms right now.", failed: "Rooms couldn’t load. Please try again in a moment.",
  },
  fr: {
    rooms: "Salons", profile: "Mon profil", safety: "Sécurité",
    title: "Des conversations autour d’une question",
    intro: "Human Room réunit des personnes aux points de vue différents. L’hôte peut consigner les principaux éléments de la discussion dans un Human Brief.",
    create: "Créer un salon", explore: "Découvrir les salons ouverts", process: "Comment ça marche",
    steps: [
      ["Choisir une question", "Partez d’une question qui mérite une conversation."],
      ["Réunir les points de vue", "Les personnes proposent leurs idées. L’hôte choisit les participants."],
      ["Échanger et garder une trace", "Les participants discutent et donnent leur avis. L’hôte peut publier une synthèse."],
    ],
    active: "Salons actifs", editorial: "Éditorial", loading: "Chargement des salons…",
    empty: "Aucun salon public n’est ouvert pour le moment.", failed: "Les salons n’ont pas pu être chargés. Veuillez réessayer dans quelques instants.",
  },
  es: {
    rooms: "Salas", profile: "Mi perfil", safety: "Seguridad",
    title: "Conversaciones en torno a una pregunta",
    intro: "Human Room reúne a personas con perspectivas diferentes. El anfitrión puede recoger los puntos principales de la conversación en un Human Brief.",
    create: "Crear una sala", explore: "Explorar salas abiertas", process: "Cómo funciona",
    steps: [
      ["Elige una pregunta", "Empieza con una pregunta que merezca una conversación."],
      ["Reúne perspectivas", "Las personas se postulan con sus ideas. El anfitrión elige a los participantes."],
      ["Conversa y documenta", "Los participantes conversan y comparten comentarios. El anfitrión puede publicar un resumen."],
    ],
    active: "Salas activas", editorial: "Editorial", loading: "Cargando salas…",
    empty: "No hay salas públicas abiertas en este momento.", failed: "No se pudieron cargar las salas. Inténtalo de nuevo en unos instantes.",
  },
} as const;

function Page() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const { locale } = useI18n();
  const t = COPY[locale];
  const path = pathname.replace(/\/$/, "");
  if (path === "/human-room") return <Home />;
  if (!humanRoomConfigured() && path !== "/human-room/seguranca" && path !== "/human-room/salas" && !path.startsWith("/human-room/salas/")) {
    return (
      <main className="ldr-home-wrap py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/human-room" className="font-bold text-primary">Human Room</Link>
          <LanguageSelect />
        </div>
        <h1 className="mt-8 font-serif text-3xl font-bold">{t.title}</h1>
        <p role="status" className="mt-4 text-muted-foreground">{t.failed}</p>
        <Link to="/human-room/salas" className="ldr-home-button ldr-home-button-primary mt-6">{t.explore}</Link>
      </main>
    );
  }
  return <Outlet />;
}

function Home() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const [rooms, setRooms] = useState<Room[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadRooms() {
      try {
        const { data, error } = await humanRoomClient().rpc("list_public_human_rooms").limit(6);
        if (error) throw error;
        if (active) setRooms(data ?? []);
      } catch {
        if (active) setFailed(true);
      }
    }
    void loadRooms();
    return () => { active = false; };
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-card">
        <nav className="ldr-home-wrap ldr-home-nav" aria-label="Human Room">
          <Link to="/ecossistema" className="mr-auto inline-flex min-h-11 items-center gap-2 font-bold">Human Room <span className="text-primary">· LDR</span></Link>
          <Link to="/human-room/salas" className="inline-flex min-h-11 items-center font-semibold">{t.rooms}</Link>
          <Link to="/human-room/perfil" className="inline-flex min-h-11 items-center font-semibold">{t.profile}</Link>
          <Link to="/human-room/seguranca" className="inline-flex min-h-11 items-center font-semibold">{t.safety}</Link>
          <LanguageSelect className="ldr-home-controls" />
        </nav>
      </header>
      <div className="ldr-home-wrap py-10 sm:py-16">
        <section className="rounded-2xl bg-accent p-6 sm:p-12">
          <h1 className="max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-7 text-muted-foreground">{t.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/human-room/criar" className="ldr-home-button ldr-home-button-primary">{t.create}</Link>
            <Link to="/human-room/salas" className="ldr-home-button">{t.explore}</Link>
          </div>
        </section>
        <section className="mt-10">
          <h2 className="font-serif text-3xl font-bold">{t.process}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {t.steps.map(([title, description]) => (
              <article key={title} className="rounded-2xl border bg-card p-5">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="mt-10">
          <h2 className="font-serif text-3xl font-bold">{t.active}</h2>
          {rooms?.length ? (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map(room => (
                <li key={room.slug}>
                  <Link to="/human-room/salas/$slug" params={{ slug: room.slug }} className="block h-full rounded-2xl border bg-card p-5">
                    <span className="text-sm font-bold text-primary">{room.is_demo ? `${t.editorial} · ` : ""}{room.objective}</span>
                    <strong className="mt-1 block text-lg">{room.title}</strong>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" className="mt-3 text-muted-foreground">{failed ? t.failed : rooms ? t.empty : t.loading}</p>
          )}
        </section>
      </div>
    </main>
  );
}
