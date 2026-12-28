import { Fragment, useState } from "react";
import type { AcademyReadingEdition } from "@/lib/academy-reading-editions";
import { isApprovedReadingEdition, isReleasedAcademyPracticeGuide } from "@/lib/academy-reading-editions";

const COPY = {
  "pt": {
    "table": "Tabela da unidade",
    "title": "Edição de leitura",
    "intro": "Esta edição não altera as conclusões nem o progresso do currículo histórico e não emite certificados.",
    "estimate": "Leitura estimada em {range} minutos, sem contar exercícios.",
    "progress": "{done} de {total} unidades concluídas",
    "units": "Unidades da edição de leitura",
    "practice": "Percurso prático — 60 horas estimadas",
    "practiceTime": "12 h de estudo, 18 h de exercícios, 12 h de casos, 14 h de projeto e 4 h de revisão. O tempo é estimado, não é duração validada nem carga horária certificada.",
    "done": "Unidade concluída",
    "saving": "Salvando…",
    "mark": "Marcar como concluída",
    "loadError": "Não foi possível consultar o progresso. Recarregue a página ou tente concluir a unidade.",
    "saveError": "Não foi possível confirmar a conclusão. Tente novamente."
  },
  "en": {
    "table": "Unit table",
    "title": "Reading edition",
    "intro": "This edition does not change previous completions or progress and does not issue certificates.",
    "estimate": "Estimated reading time is {range} minutes, excluding exercises.",
    "progress": "{done} of {total} units completed",
    "units": "Reading edition units",
    "practice": "Practice guide · estimated 60 hours",
    "practiceTime": "12 hours of study, 18 of exercises, 12 of case studies, 14 of project work and 4 of review. These are estimated hours.",
    "done": "Unit completed",
    "saving": "Saving…",
    "mark": "Mark as complete",
    "loadError": "Progress could not be loaded. Reload the page or try completing the unit.",
    "saveError": "Completion could not be confirmed. Try again."
  },
  "fr": {
    "table": "Tableau de l’unité",
    "title": "Édition de lecture",
    "intro": "Cette édition ne modifie pas les validations ni la progression antérieures et ne délivre pas de certificat.",
    "estimate": "Temps de lecture estimé à {range} minutes, hors exercices.",
    "progress": "{done} unités sur {total} terminées",
    "units": "Unités de l’édition de lecture",
    "practice": "Parcours pratique · 60 heures estimées",
    "practiceTime": "12 h d’étude, 18 h d’exercices, 12 h d’études de cas, 14 h de projet et 4 h de révision. Ces durées sont estimées.",
    "done": "Unité terminée",
    "saving": "Enregistrement…",
    "mark": "Marquer comme terminée",
    "loadError": "Impossible de charger la progression. Actualisez la page ou essayez de terminer l’unité.",
    "saveError": "Impossible de confirmer la fin de l’unité. Réessayez."
  },
  "es": {
    "table": "Tabla de la unidad",
    "title": "Edición de lectura",
    "intro": "Esta edición no modifica las finalizaciones ni el progreso anteriores y no emite certificados.",
    "estimate": "Tiempo de lectura estimado de {range} minutos, sin contar ejercicios.",
    "progress": "{done} de {total} unidades completadas",
    "units": "Unidades de la edición de lectura",
    "practice": "Recorrido práctico · 60 horas estimadas",
    "practiceTime": "12 h de estudio, 18 h de ejercicios, 12 h de casos, 14 h de proyecto y 4 h de revisión. Son horas estimadas.",
    "done": "Unidad completada",
    "saving": "Guardando…",
    "mark": "Marcar como completada",
    "loadError": "No se pudo cargar el progreso. Recarga la página o intenta completar la unidad.",
    "saveError": "No se pudo confirmar la finalización. Vuelve a intentarlo."
  }
} as const;

// Intentionally small Markdown subset. React escapes raw HTML and URLs stay text.
function Inline({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/(\*\*[^*]+\*\*)/g)
        .map((part, index) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={index}>{part.slice(2, -2)}</strong>
          ) : (
            <Fragment key={index}>{part}</Fragment>
          ),
        )}
    </>
  );
}
export function AcademyMarkdown({ body, locale = "pt" }: { body: string; locale?: keyof typeof COPY }) {
  return (
    <div className="space-y-5 leading-8 text-slate-700">
      {body
        .replace(/^(#{1,3} [^\n]+)\n(?!\n|#{1,3} )/gm, "$1\n\n")
        .split(/\r?\n\s*\r?\n/)
        .map((block, index) => {
          const lines = block.split(/\r?\n/);
          if (lines.length > 1 && /^\|/.test(lines[0]!) && /^\|[\s:|-]+\|$/.test(lines[1]!)) {
            const cells = (line: string) =>
              line
                .trim()
                .replace(/^\||\|$/g, "")
                .split("|")
                .map((cell) => cell.trim());
            return (
              <div
                key={index}
                className="overflow-x-auto"
                role="region"
                aria-label={COPY[locale].table}
                tabIndex={0}
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr>
                      {cells(lines[0]!).map((cell, i) => (
                        <th scope="col" className="border p-3" key={i}>
                          <Inline text={cell} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {lines.slice(2).map((line, i) => (
                      <tr key={i}>
                        {cells(line).map((cell, j) => (
                          <td className="border p-3 align-top" key={j}>
                            <Inline text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          if (lines.every((line) => /^#{1,3}\s/.test(line)))
            return (
              <Fragment key={index}>
                {lines.map((line, i) => (
                  <h3 key={i} className="mt-6 font-serif text-2xl text-slate-900">
                    <Inline text={line.replace(/^#{1,3}\s+/, "")} />
                  </h3>
                ))}
              </Fragment>
            );
          return (
            <p key={index} className="whitespace-pre-wrap break-words">
              <Inline text={block} />
            </p>
          );
        })}
    </div>
  );
}

export function AcademyReadingEditionView({
  edition,
  initialCompleted,
  locale = "pt",
  onComplete,
}: {
  edition: AcademyReadingEdition;
  locale?: keyof typeof COPY;
  initialCompleted?: string[] | null;
  onComplete?: (unitId: string) => Promise<string[]>;
}) {
  const t = COPY[locale];
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState(initialCompleted ?? []);
  const [pendingUnit, setPendingUnit] = useState<string | null>(null);
  const [error, setError] = useState<"loadError" | "saveError" | null>(
    initialCompleted === null ? "loadError" : null,
  );

  // Defense in depth: the component must not display pending candidates even in a direct mount.
  if (!isApprovedReadingEdition(edition)) return null;
  const unit = edition.modules[Math.min(index, edition.modules.length - 1)]!;
  const unitCompleted = completed.includes(unit.id);
  const completeUnit = async () => {
    if (!onComplete || pendingUnit || unitCompleted) return;
    setPendingUnit(unit.id);
    setError(null);
    try {
      setCompleted(await onComplete(unit.id));
    } catch {
      setError("saveError");
    } finally {
      setPendingUnit(null);
    }
  };
  const practiceGuide = isReleasedAcademyPracticeGuide(edition.practiceGuide, edition) ? edition.practiceGuide : null;
  const practiceUnit = practiceGuide?.modules.find(module => module.id === unit.id);
  return (
    <section
      className="rounded-2xl border bg-white p-5 sm:p-8"
      aria-label={t.title}
    >
      <h2 className="font-serif text-2xl">{t.title}</h2>
      <p className="mt-3 text-sm text-slate-600">
        {t.intro}
      </p>
      {edition.releaseMode === "reading-only" && (
        <p className="mt-3 text-sm text-slate-600">
          {t.estimate.replace("{range}", `${edition.estimatedReadingMinutes?.min}–${edition.estimatedReadingMinutes?.max}`)}
        </p>
      )}
      {edition.releaseDisclosure && (
        <p className="mt-3 text-sm text-slate-600" lang={edition.locale}>{edition.releaseDisclosure}</p>
      )}
      {onComplete && (
        <p role="status" className="mt-3 text-sm font-semibold text-slate-700">
          {t.progress.replace("{done}", String(completed.length)).replace("{total}", String(edition.modules.length))}
        </p>
      )}
      <nav aria-label={t.units} className="my-5">
        <ol className="space-y-2">
          {edition.modules.map((module, i) => (
            <li key={module.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-current={unit.id === module.id ? "step" : undefined}
                className="text-left font-semibold underline focus-visible:outline-2"
              >
                <span lang={edition.locale}>{i + 1}. {module.title}</span>
                {completed.includes(module.id) && ` · ${t.done}`}
              </button>
            </li>
          ))}
        </ol>
      </nav>
      <article lang={edition.locale} aria-label={unit.title}>
        <h2 className="mb-5 font-serif text-3xl">{unit.title}</h2>
        <AcademyMarkdown locale={locale} body={unit.body} />
      </article>
      {practiceGuide && practiceUnit && (
        <section aria-label={t.practice} className="mt-10 space-y-5 border-t pt-8">
          <h2 className="font-serif text-2xl">{t.practice}</h2>
          <p className="text-sm text-slate-600">
            {t.practiceTime}
          </p>
          <p className="text-sm text-slate-600" lang={edition.locale}>{practiceGuide.reviewDisclosure}</p>
          <div lang={edition.locale}><AcademyMarkdown locale={locale} body={practiceUnit.body} /></div>
        </section>
      )}
      {onComplete && (
        <div className="mt-8 border-t pt-5">
          <button
            type="button"
            disabled={unitCompleted || pendingUnit !== null}
            onClick={completeUnit}
            className="min-h-11 rounded-xl bg-[#071426] px-4 py-2 font-bold text-white disabled:opacity-60"
          >
            {unitCompleted ? t.done : pendingUnit === unit.id ? t.saving : t.mark}
          </button>
          {error && <p role="alert" className="mt-3 text-sm text-red-700">{t[error]}</p>}
        </div>
      )}
    </section>
  );
}
