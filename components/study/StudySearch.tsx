"use client";

import Link from "next/link";
import { useState } from "react";
import { GROUP_LABEL, searchTopics, studyTopicHref } from "@/lib/study";
import type { StudyGroup } from "@/types/study";

const GROUPS: StudyGroup[] = ["sintassi", "morfologia"];

/** Chip di un argomento: porta alla sua scheda */
function TopicChip({ slug, title }: { slug: string; title: string }) {
  return (
    <Link
      href={studyTopicHref(slug)}
      className="inline-flex min-h-11 items-center rounded-full border-2 border-control bg-paper px-5 text-base font-semibold text-ink hover:bg-paper-sunk"
    >
      {title}
    </Link>
  );
}

/**
 * Studia01: materia, «Cerca un argomento» e argomenti raggruppati in Sintassi e Morfologia.
 * Scrivendo, l'elenco si filtra. Ci arriva anche la ricerca della Home (?q=).
 */
export function StudySearch({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = searchTopics(query);

  return (
    <div className="flex flex-col gap-6">
      {/* Materia: Latino; il Greco arriva più avanti */}
      <div role="group" aria-label="Materia" className="flex flex-wrap gap-3">
        <span
          aria-current="true"
          className="inline-flex min-h-11 items-center rounded-full border-2 border-subject-latin bg-subject-latin-bg px-5 text-base font-semibold text-subject-latin"
        >
          Latino
        </span>
        <span
          aria-disabled="true"
          className="inline-flex min-h-11 items-center rounded-full border-2 border-dashed border-on-scene/40 px-5 text-base text-on-scene-muted"
        >
          Greco · presto
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="cerca-argomento" className="font-bold text-on-scene">
          Cerca un argomento
        </label>
        <input
          id="cerca-argomento"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Es. ablativo assoluto"
          autoComplete="off"
          className="h-14 w-full rounded-control border-2 border-control bg-paper px-5 text-lg text-ink placeholder:text-ink-muted"
        />
      </div>

      <div aria-live="polite" className="flex flex-col gap-6">
        {results.length === 0 ? (
          // TODO (Giulia): testo da confermare (README §5); «Scrivici» porterà a un contatto
          <p className="text-base text-on-scene">Non c’è ancora. Scrivici quale ti serve.</p>
        ) : (
          GROUPS.map((group) => {
            const topics = results.filter((t) => t.group === group);
            if (topics.length === 0) return null;
            return (
              <section key={group} aria-labelledby={`gruppo-${group}`} className="flex flex-col gap-3">
                <h2 id={`gruppo-${group}`} className="text-sm font-bold uppercase tracking-[0.08em] text-on-scene-muted">
                  {GROUP_LABEL[group]}
                </h2>
                <div className="flex flex-wrap gap-3">
                  {topics.map((t) => (
                    <TopicChip key={t.slug} slug={t.slug} title={t.title} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
