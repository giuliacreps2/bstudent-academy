"use client";

import { useState } from "react";
import { TopicCard } from "@/components/journal/TopicCard";
import {
  GROUP_LABEL,
  STUDY_STEPS,
  searchTopics,
  studyTopicHref,
} from "@/lib/study";
import type { StudyGroup } from "@/types/study";

const GROUPS: StudyGroup[] = ["sintassi", "morfologia"];

// Per ora c'è solo il Latino (il Greco arriva più avanti); ogni argomento si studia in STUDY_STEPS tappe
const SUBJECT = "Latino";
const STEPS_LABEL = `${STUDY_STEPS.length} tappe`;

/**
 * Studia01: materia, «Cerca un argomento» e argomenti raggruppati in Sintassi e Morfologia.
 * Scrivendo, l'elenco si filtra. Ci arriva anche la ricerca della Home (?q=).
 * Kit Journal: carte degli argomenti in stile Cerca di Spotify, nel colore della materia (tavola 03).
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
          className="inline-flex min-h-11 items-center rounded-j-pill bg-j-latin px-5 text-base font-bold text-j-ink"
        >
          Latino
        </span>
        <span
          aria-disabled="true"
          className="inline-flex min-h-11 items-center rounded-j-pill bg-j-note px-5 text-base text-j-on-night-muted"
        >
          Greco · presto
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="cerca-argomento" className="font-bold text-j-on-night">
          Cerca un argomento
        </label>
        <div className="flex h-12 items-center gap-3 rounded-j-pill bg-j-note px-5 focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-white">
          <span aria-hidden="true">🔍</span>
          <input
            id="cerca-argomento"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Es. ablativo assoluto"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-[17px] text-j-on-night outline-none placeholder:text-j-on-night-muted"
          />
        </div>
      </div>

      <div aria-live="polite" className="flex flex-col gap-6">
        {results.length === 0 ? (
          // TODO (Giulia): testo da confermare (README §5); «Scrivici» porterà a un contatto
          <p className="rounded-j-note bg-j-note px-5 py-4 text-base text-j-on-night">
            Non c’è ancora. Scrivici quale ti serve.
          </p>
        ) : (
          GROUPS.map((group) => {
            const topics = results.filter((t) => t.group === group);
            if (topics.length === 0) return null;
            return (
              <section
                key={group}
                aria-labelledby={`gruppo-${group}`}
                className="flex flex-col gap-3"
              >
                <h2
                  id={`gruppo-${group}`}
                  className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted"
                >
                  {GROUP_LABEL[group]}
                </h2>
                <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {topics.map((t) => (
                    <li key={t.slug}>
                      <TopicCard
                        href={studyTopicHref(t.slug)}
                        title={t.title}
                        subject={SUBJECT}
                        meta={STEPS_LABEL}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })
        )}
      </div>
    </div>
  );
}
