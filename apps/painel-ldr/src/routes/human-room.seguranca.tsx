import { createFileRoute, Link } from "@tanstack/react-router";
import { LanguageSelect, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/human-room/seguranca")({ component: Page });

const COPY = {
  pt: {
    title: "Segurança e regras de uso",
    rules: [
      ["Somente adultos", "O Human Room é destinado a pessoas adultas."],
      ["Respeite os participantes", "Assédio, ódio, ameaças, humilhação e pressão são proibidos."],
      ["Proteja a privacidade", "Preserve informações pessoais e dados privados."],
      ["Contribua com a pergunta", "A seleção prioriza contribuições e perspectivas relevantes para a conversa."],
    ],
  },
  en: {
    title: "Safety and community rules",
    rules: [
      ["Adults only", "Human Room is for adults."],
      ["Respect participants", "Harassment, hate, threats, humiliation and pressure are prohibited."],
      ["Protect privacy", "Keep personal information and private data confidential."],
      ["Contribute to the question", "Selection prioritizes contributions and perspectives relevant to the conversation."],
    ],
  },
  fr: {
    title: "Sécurité et règles d’utilisation",
    rules: [
      ["Réservé aux adultes", "Human Room est destiné aux personnes majeures."],
      ["Respecter les participants", "Le harcèlement, la haine, les menaces, l’humiliation et les pressions sont interdits."],
      ["Protéger la vie privée", "Préservez les informations personnelles et les données privées."],
      ["Contribuer à la discussion", "La sélection privilégie les contributions et les perspectives pertinentes pour la conversation."],
    ],
  },
  es: {
    title: "Seguridad y normas de uso",
    rules: [
      ["Solo para adultos", "Human Room está destinado a personas adultas."],
      ["Respeta a los participantes", "Se prohíben el acoso, el odio, las amenazas, la humillación y las presiones."],
      ["Protege la privacidad", "Mantén la confidencialidad de la información personal y los datos privados."],
      ["Contribuye a la conversación", "La selección prioriza las contribuciones y perspectivas pertinentes para la conversación."],
    ],
  },
} as const;

function Page() {
  const { locale } = useI18n();
  const t = COPY[locale];

  return (
    <main className="ldr-home-wrap py-10 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link to="/human-room" className="inline-flex min-h-11 items-center font-bold text-primary">← Human Room</Link>
        <LanguageSelect />
      </div>
      <h1 className="my-8 font-serif text-4xl font-bold sm:text-5xl">{t.title}</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {t.rules.map(([title, detail]) => (
          <section key={title} className="rounded-2xl border bg-card p-6">
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-2 text-muted-foreground">{detail}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
