"use client";

import { STUDY_STEPS } from "@/lib/study";
import { useStudyProgress } from "@/lib/study-progress";
import { Button } from "@/components/journal/Button";

/**
 * Studia02 · le tappe dell'argomento sulle righe del quaderno (kit Journal, tavola 03, regola 13):
 * - fatte: ✅ e barrate;
 * - in corso: 👉, evidenziatore giallo e «ORA»;
 * - da fare: un cerchietto (i titoli dei pezzi hanno già il loro numero).
 */
export function TopicSteps({ slug }: { slug: string }) {
  const [progress] = useStudyProgress(slug);
  const done = progress?.stepsDone ?? [];
  const currentIndex = STUDY_STEPS.findIndex((s) => !done.includes(s.key));

  return (
    <section aria-labelledby="come-lo-studiamo" className="flex flex-col">
      <h2 id="come-lo-studiamo" className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">
        Come lo studiamo
      </h2>
      <ol className="mt-2 flex flex-col">
        {STUDY_STEPS.map((step, i) => {
          const isDone = done.includes(step.key);
          const isCurrent = !isDone && i === currentIndex;
          return (
            <li
              key={step.key}
              aria-current={isCurrent ? "step" : undefined}
              className={`-mx-3 grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-x-3 rounded-[6px] px-3 py-3 ${
                isCurrent ? "bg-j-highlight" : ""
              }`}
            >
              <span className="flex justify-center text-[20px] leading-none" aria-hidden="true">
                {isDone ? "✅" : isCurrent ? "👉" : <span className="block size-4 rounded-full border-2 border-j-ink-muted" />}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className={`text-[18px] font-bold leading-snug ${isDone ? "line-through decoration-2" : ""}`}>
                  {step.title}
                  {isDone && <span className="sr-only"> (fatta)</span>}
                  {isCurrent && <span className="sr-only"> (in corso)</span>}
                </span>
                <span className="text-[15px] text-j-ink-muted">{step.note}</span>
              </span>
              {isCurrent ? (
                <span aria-hidden="true" className="rounded-j-pill bg-j-night px-2.5 py-1 text-[12px] font-extrabold tracking-[0.06em] text-j-on-night">
                  ORA
                </span>
              ) : (
                <span />
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** «Inizia», oppure «Riprendi» se l'argomento è già iniziato. Sulla carta: primario notte. */
export function TopicStartButton({ slug }: { slug: string }) {
  const [progress] = useStudyProgress(slug);
  const first = STUDY_STEPS[0].href(slug);
  return (
    <Button href={progress?.lastHref ?? first} surface="paper" size="lg" block>
      {progress?.lastHref ? "Riprendi" : "Inizia"} <span aria-hidden="true">→</span>
    </Button>
  );
}
