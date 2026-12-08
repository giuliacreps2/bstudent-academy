"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { markStepDone, useStudyProgress } from "@/lib/study-progress";
import { BoxLabel } from "@/components/study/StudyBreadcrumb";
import { RichText } from "@/components/study/RichText";
import type { Ridillo, StudyStepKey } from "@/types/study";

/**
 * Riquadro «Ridillo con parole tue» (README §3, wireframe Studia04 e Studia06).
 * Il testo si salva. Studia04: «Hai usato queste parole?»; Studia06: «Confronta con la risposta modello».
 * In fondo il bottone al passo dopo, che segna questo passo come fatto.
 */
export function RidilloCard({
  slug,
  piece,
  step,
  ridillo,
  nextLabel,
  nextHref,
}: {
  slug: string;
  piece: number;
  step: StudyStepKey;
  ridillo: Ridillo;
  nextLabel: string;
  nextHref: string;
}) {
  const router = useRouter();
  const [progress, save] = useStudyProgress(slug);
  const [showModel, setShowModel] = useState(false);
  const saved = progress?.ridilli[piece] ?? { text: "", checked: [] };

  const update = (change: Partial<typeof saved>) =>
    save((p) => ({ ...p, ridilli: { ...p.ridilli, [piece]: { ...(p.ridilli[piece] ?? { text: "", checked: [] }), ...change } } }));

  const next = () => {
    markStepDone(slug, step);
    router.push(nextHref);
  };

  return (
    <aside aria-labelledby={`ridillo-${piece}`} className="bs-paper flex h-full flex-col gap-5 rounded-paper-lg border-2 border-ink p-6">
      <BoxLabel id={`ridillo-${piece}`}>Ridillo con parole tue</BoxLabel>
      <p className="text-base text-ink-muted">{ridillo.intro}</p>

      <div className="flex flex-col gap-2">
        {ridillo.keywords && (
          <label htmlFor={`spiegazione-${piece}`} className="font-bold">
            La tua spiegazione
          </label>
        )}
        <textarea
          id={`spiegazione-${piece}`}
          aria-label={ridillo.keywords ? undefined : "La tua spiegazione"}
          rows={5}
          value={saved.text}
          onChange={(e) => update({ text: e.target.value })}
          className="w-full rounded-control border-2 border-control bg-paper px-4 py-3 text-base leading-7 text-ink"
        />
      </div>

      {ridillo.keywords && (
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-bold">Hai usato queste parole?</legend>
          {ridillo.keywords.map((word) => {
            const checked = saved.checked.includes(word);
            return (
              <label key={word} className="flex min-h-9 cursor-pointer items-center gap-3 text-base">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => update({ checked: checked ? saved.checked.filter((w) => w !== word) : [...saved.checked, word] })}
                  className="size-5 accent-[var(--text-accent)]"
                />
                {word}
              </label>
            );
          })}
        </fieldset>
      )}

      {ridillo.model && (
        <div className="flex flex-col gap-3">
          <button
            type="button"
            aria-expanded={showModel}
            onClick={() => setShowModel((v) => !v)}
            className="bs-btn-secondary h-14 w-full justify-start text-base"
          >
            Confronta con la risposta modello
          </button>
          {showModel && (
            <p className="rounded-row bg-paper-sunk px-4 py-3 text-base leading-7">
              <RichText text={ridillo.model} />
            </p>
          )}
        </div>
      )}

      <div className="mt-auto pt-4">
        <button type="button" onClick={next} className="bs-btn-primary">
          {nextLabel}
        </button>
      </div>
    </aside>
  );
}
