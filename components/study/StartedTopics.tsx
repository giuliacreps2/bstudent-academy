"use client";

import Link from "next/link";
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
      <div className="flex items-center gap-5 rounded-paper border-2 border-dashed border-on-scene/30 p-6">
        <span aria-hidden="true" className="size-16 shrink-0 rounded-row border-2 border-dashed border-on-scene/40" />
        <div className="flex flex-col gap-1">
          <p className="font-bold text-on-scene">Ancora nessun argomento iniziato</p>
          <p className="text-on-scene-muted">Quelli che cominci li ritrovi qui, al punto in cui li hai lasciati.</p>
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="iniziati" className="flex flex-col gap-3">
      <h2 id="iniziati" className="text-sm font-bold uppercase tracking-[0.08em] text-on-scene-muted">
        Argomenti iniziati
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {started.map((t) => (
          <li key={t.slug} className="bs-paper flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-display text-[17px] font-extrabold">{getTopicSummary(t.slug)?.title ?? t.slug}</p>
              <p className="text-sm text-ink-muted">{t.done ? "Fatto" : t.lastLabel}</p>
            </div>
            <Link href={t.lastHref} className="bs-btn-secondary shrink-0">
              {t.done ? "Rivedi" : "Riprendi"}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
