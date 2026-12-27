import { curriculumItem } from "@/lib/curriculum-item";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { useEffect, useState } from "react";
import {
  FREE_HR_HOURS,
  FREE_HR_UNITS,
} from "@/content/free-hr-formation";
import { clientFreeHrFormation } from "@/lib/free-hr-formation.functions";
import { clientSaveProgress } from "@/lib/learning.functions";
export const Route = createFileRoute("/_clientarea/cliente/formacoes/gestao-pessoas-rh")({
  component: Course,
});
const COPY = {
  "pt": {
    "title": "Formação em Gestão de Pessoas e Recursos Humanos",
    "loading": "Carregando formação…",
    "retry": "Tentar novamente",
    "review": "Programa em revisão. Carga horária anunciada a validar.",
    "unavailable": "A formação está indisponível neste momento.",
    "library": "Voltar à biblioteca",
    "completed": "concluído",
    "units": "unidades",
    "reading": "Leitura",
    "inDevelopment": "Aula em desenvolvimento",
    "preserved": "O conteúdo desta aula está em revisão. O progresso anterior permanece disponível. Novas conclusões dependem da validação das aulas, das atividades e da carga horária.",
    "unitDone": "Unidade concluída",
    "contentReview": "Conteúdo em revisão",
    "prev": "Anterior",
    "next": "Próxima",
    "language": "Currículo disponível em português.",
    "notice": "Formação livre de caráter profissional. Não corresponde a graduação nem confere diploma de nível superior reconhecido pelo MEC."
  },
  "en": {
    "title": "People Management and Human Resources",
    "loading": "Loading course…",
    "retry": "Try again",
    "review": "Program under review. Advertised hours are pending validation.",
    "unavailable": "The course is currently unavailable.",
    "library": "Back to the library",
    "completed": "completed",
    "units": "units",
    "reading": "Reading",
    "inDevelopment": "Lesson in development",
    "preserved": "This lesson is under review. Your previous progress remains available. New completions require validation of lessons, activities and course hours.",
    "unitDone": "Unit completed",
    "contentReview": "Content under review",
    "prev": "Previous",
    "next": "Next",
    "language": "Curriculum available in Portuguese.",
    "notice": "This is a non-degree professional course and does not award a higher education diploma recognized by Brazil’s Ministry of Education."
  },
  "fr": {
    "title": "Gestion des équipes et ressources humaines",
    "loading": "Chargement de la formation…",
    "retry": "Réessayer",
    "review": "Programme en révision. Volume horaire annoncé à valider.",
    "unavailable": "La formation est actuellement indisponible.",
    "library": "Retour à la bibliothèque",
    "completed": "terminé",
    "units": "unités",
    "reading": "Lecture",
    "inDevelopment": "Leçon en cours de préparation",
    "preserved": "Cette leçon est en révision. Votre progression précédente reste disponible. Toute nouvelle validation nécessite l’approbation des leçons, des activités et du volume horaire.",
    "unitDone": "Unité terminée",
    "contentReview": "Contenu en révision",
    "prev": "Précédent",
    "next": "Suivant",
    "language": "Programme disponible en portugais.",
    "notice": "Il s’agit d’une formation professionnelle non diplômante. Elle ne délivre pas de diplôme de l’enseignement supérieur reconnu par le ministère brésilien de l’Éducation."
  },
  "es": {
    "title": "Gestión de Personas y Recursos Humanos",
    "loading": "Cargando la formación…",
    "retry": "Volver a intentar",
    "review": "Programa en revisión. Carga horaria anunciada pendiente de validación.",
    "unavailable": "La formación no está disponible en este momento.",
    "library": "Volver a la biblioteca",
    "completed": "completado",
    "units": "unidades",
    "reading": "Lectura",
    "inDevelopment": "Lección en desarrollo",
    "preserved": "Esta lección está en revisión. Tu progreso anterior sigue disponible. Las nuevas finalizaciones requieren validar las lecciones, actividades y horas.",
    "unitDone": "Unidad completada",
    "contentReview": "Contenido en revisión",
    "prev": "Anterior",
    "next": "Siguiente",
    "language": "Programa disponible en portugués.",
    "notice": "Es una formación profesional libre y no otorga un título de educación superior reconocido por el Ministerio de Educación de Brasil."
  }
} as const;

type S = { completed: string[]; unit: number };
const KEY = "ldr-free-hr-600h-v1",
  EMPTY: S = { completed: [], unit: 0 };
function load(): S {
  if (typeof window === "undefined") return EMPTY;
  try {
    return JSON.parse(localStorage.getItem(KEY) || "") || EMPTY;
  } catch {
    return EMPTY;
  }
}
function Course() {
  const { locale } = useI18n();
  const t = COPY[locale];
  const offerFn = useServerFn(clientFreeHrFormation),
    saveProgressFn = useServerFn(clientSaveProgress);
  const { data, isError, refetch } = useQuery({ queryKey: ["hr-formation"], queryFn: () => offerFn({}) });
  const [s, setS] = useState<S>(EMPTY);
  useEffect(() => setS(load()), []);
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(s));
  }, [s]);
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("payment") === "success"
    )
      refetch();
  }, [refetch]);
  const u = curriculumItem(FREE_HR_UNITS, Math.min(s.unit, FREE_HR_UNITS.length - 1)),
    pct = Math.round((s.completed.length / FREE_HR_UNITS.length) * 100);
  if (isError) return <p role="alert">{t.unavailable} <button type="button" className="underline" onClick={() => void refetch()}>{t.retry}</button></p>;
  if (!data) return <p role="status">{t.loading}</p>;
  if (!data.entitled)
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <section className="rounded-[28px] bg-gradient-to-br from-[#064e3b] to-[#047857] p-7 text-white">
          <p className="text-xs font-black uppercase tracking-[.2em] text-emerald-200">
            {t.review} ({FREE_HR_HOURS} h)
          </p>
          <h1 className="mt-3 font-serif text-4xl">{t.title}</h1>
          <p className="mt-3 text-sm leading-6 text-white/85">
            {t.unavailable}
          </p>
          <Link
            to="/cliente/biblioteca"
            className="mt-5 inline-flex rounded-xl bg-white px-5 py-3 text-sm font-black text-[#065f46]"
          >
            {t.library}
          </Link>
        </section>
        <p className="rounded-xl border p-4 text-xs leading-5 text-muted-foreground">
          {t.notice}
        </p>
      </div>
    );
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <header className="rounded-[28px] bg-gradient-to-br from-[#064e3b] to-[#047857] p-6 text-white">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[.18em] text-emerald-200">
          <GraduationCap className="h-4 w-4" />
          {t.review} ({FREE_HR_HOURS} h)
        </div>
        <h1 className="mt-2 font-serif text-3xl">{t.title}</h1>
        <p className="mt-2 text-sm">{t.language}</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
          <div className="h-full bg-white" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-2 text-xs">
          {pct}% {t.completed} · {s.completed.length}/{FREE_HR_UNITS.length} {t.units}
        </p>
      </header>
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="max-h-[70vh] overflow-auto rounded-2xl border bg-white p-3">
          {FREE_HR_UNITS.map((x, i) => (
            <button
              key={x.id}
              onClick={() => setS((v) => ({ ...v, unit: i }))}
              className={`mb-1 flex w-full gap-2 rounded-xl p-2 text-left text-xs ${i === s.unit ? "bg-emerald-50 font-bold" : ""}`}
            >
              <span>{s.completed.includes(x.id) ? "✓" : "○"}</span>
              <span>
                <b>{x.module}</b>
                <br />
                {x.title}
              </span>
            </button>
          ))}
        </aside>
        <main className="rounded-2xl border bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-wide text-emerald-700">{u.module}</p>
          <h2 className="mt-2 text-2xl font-black text-[#0b2341]">{u.title}</h2>
          <div className="mt-5 flex gap-2 text-sm font-bold">
            <BookOpen className="h-5 w-5" />
            {t.reading}
          </div>
          <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950">
            <h3 className="font-bold">Aula específica em desenvolvimento</h3>
            <p>
              {t.preserved}
            </p>
          </div>
          <button
            disabled
            title={t.contentReview}
            onClick={() =>
              setS((v) => {
                const completed = v.completed.includes(u.id) ? v.completed : [...v.completed, u.id];
                const progressPercent = Math.round((completed.length / FREE_HR_UNITS.length) * 100);
                saveProgressFn({
                  data: {
                    productKey: "formacao_gestao_pessoas_rh",
                    progressPercent,
                    currentLocation: u.id,
                  },
                });
                return { ...v, completed };
              })
            }
            className="mt-5 rounded-xl bg-[#047857] px-4 py-3 text-sm font-black text-white"
          >
            <CheckCircle2 className="mr-2 inline h-4 w-4" />
            {s.completed.includes(u.id) ? t.unitDone : t.contentReview}
          </button>
          <div className="mt-6 flex justify-between">
            <button
              disabled={s.unit === 0}
              onClick={() => setS((v) => ({ ...v, unit: Math.max(0, v.unit - 1) }))}
              className="rounded-lg border px-3 py-2 text-sm disabled:opacity-30"
            >
              <ChevronLeft className="inline h-4 w-4" /> {t.prev}
            </button>
            <button
              disabled={s.unit >= FREE_HR_UNITS.length - 1}
              onClick={() =>
                setS((v) => ({ ...v, unit: Math.min(FREE_HR_UNITS.length - 1, v.unit + 1) }))
              }
              className="rounded-lg border px-3 py-2 text-sm disabled:opacity-30"
            >
              {t.next} <ChevronRight className="inline h-4 w-4" />
            </button>
          </div>
        </main>
      </div>
      <p className="rounded-xl border p-4 text-xs leading-5 text-muted-foreground">
        {t.notice}
      </p>
    </div>
  );
}
