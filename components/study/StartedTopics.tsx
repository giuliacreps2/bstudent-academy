"use client";

import { Button } from "@/components/journal/Button";
import { getTopicSummary } from "@/lib/study";
import { useStartedTopics } from "@/lib/study-progress";

/**
 * In fondo a Studia01: gli argomenti iniziati, al punto in cui lo studente li ha lasciati.
 * Senza argomenti: «Ancora nessun argomento iniziato» (wireframe).
 */
export function StartedTopics() {
  const started = useStartedTopics();
  // Prima che la pagina sia nel browser non si sa ancora: niente salti di layout
  if (started === null) return <div className="min-h-28" />;

  if (started.length === 0) {
    return (
      <div className="flex items-center gap-5 rounded-j-note bg-j-note p-5 md:p-6">
        <span aria-hidden="true" className="text-[32px]">
          📓
        </span>
        <div className="flex flex-col gap-1">
          <p className="font-bold text-j-on-night">Ancora nessun argomento iniziato</p>
          <p className="text-j-on-night-muted">Quelli che cominci li ritrovi qui, al punto in cui li hai lasciati.</p>
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="iniziati" className="flex flex-col gap-3">
      <h2 id="iniziati" className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted">
        Argomenti iniziati
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {started.map((t) => (
          <li key={t.slug} className="flex items-center justify-between gap-4 rounded-j-note bg-j-note px-5 py-4">
            <div className="min-w-0">
              <p className="text-[17px] font-extrabold">
                {t.done && <span aria-hidden="true">✅ </span>}
                {getTopicSummary(t.slug)?.title ?? t.slug}
              </p>
              <p className="text-sm text-j-on-night-muted">{t.done ? "Fatto" : t.lastLabel}</p>
            </div>
            <Button href={t.lastHref} variant="secondary" className="shrink-0">
              {t.done ? "Rivedi" : "Riprendi"}
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
