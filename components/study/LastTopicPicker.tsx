"use client";

import { useState } from "react";
import { studyExercisesHref } from "@/lib/study";

/**
 * Torna02 · «Che cosa ha ripetuto di più la prof?»: chip multipli sui punti dell'argomento e «Altro?».
 * «Facciamo esercizi su questo» porta agli esercizi con i punti scelti.
 * TODO: esercizi filtrati per punto quando ci sono (per ora la pagina degli esercizi dell'argomento).
 */
export function LastTopicPicker({ slug, points }: { slug: string; points: string[] }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const toggle = (p: string) => setChosen((c) => (c.includes(p) ? c.filter((x) => x !== p) : [...c, p]));

  return (
    <form action={studyExercisesHref(slug)} className="flex flex-col gap-8">
      {points.length > 0 && (
        <div role="group" aria-label="Punti dell’argomento" className="flex flex-wrap gap-3">
          {points.map((p) => {
            const on = chosen.includes(p);
            return (
              <button
                key={p}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(p)}
                className={`inline-flex min-h-12 items-center rounded-full border-2 px-6 text-lg ${
                  on ? "border-subject-latin bg-subject-latin-bg text-subject-latin" : "border-control bg-paper text-ink hover:bg-paper-sunk"
                }`}
              >
                {p}
              </button>
            );
          })}
          {chosen.map((p) => (
            <input key={p} type="hidden" name="punti" value={p} />
          ))}
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="altro" className="text-lg font-bold text-on-scene">
          Altro? Scrivilo con parole tue
        </label>
        <input
          id="altro"
          name="altro"
          placeholder="Es. ha detto mille volte che…"
          className="h-14 w-full rounded-control border-2 border-control bg-paper px-5 text-lg text-ink placeholder:text-ink-muted"
        />
      </div>

      <div className="flex flex-col gap-4">
        <button type="submit" className="bs-btn-primary self-start">
          Facciamo esercizi su questo
        </button>
        <p className="text-base text-on-scene-muted">Partiamo da quello che ha ribadito, poi una frase di versione.</p>
      </div>
    </form>
  );
}
