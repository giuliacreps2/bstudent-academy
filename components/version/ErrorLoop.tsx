"use client";

import Link from "next/link";
import { useState } from "react";
import { containsAny } from "@/lib/study";
import { BoxLabel } from "@/components/study/StudyBreadcrumb";
import { StepCircle } from "@/components/study/StepCircle";
import { RichText } from "@/components/study/RichText";
import type { VersionRow } from "@/types/study";

const LOOP_STEPS = ["Il termine tecnico", "Ridillo con parole tue", "Rifallo in latino", "Esercizi mirati, se serve", "Torna alla versione"];

/**
 * Giro sull'errore (wireframe Ripasso05, README §1): 1 il termine tecnico → 2 ridillo → 3 rifallo →
 * 4 esercizi mirati, se serve → 5 torna alla versione. Alla fine la riga è giusta.
 * TODO (Giulia): i testi dei passi 2–4 non sono nel wireframe; esercizi mirati veri quando ci sono.
 */
export function ErrorLoop({
  row,
  exercisesHref,
  onDone,
}: {
  row: VersionRow & { typicalError: NonNullable<VersionRow["typicalError"]> };
  exercisesHref: string;
  onDone: (text: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [ridillo, setRidillo] = useState("");
  const [redo, setRedo] = useState("");
  const [redoWrong, setRedoWrong] = useState(false);

  const checkRedo = () => {
    if (containsAny(redo, row.accepted)) {
      setRedoWrong(false);
      setStep(3);
    } else {
      setRedoWrong(true);
    }
  };

  return (
    <aside aria-labelledby={`giro-${row.n}`} className="bs-paper flex h-full flex-col gap-5 rounded-paper-lg border-2 border-accent p-6">
      <BoxLabel id={`giro-${row.n}`}>Riga {row.n}: rivediamola</BoxLabel>
      <p className="text-lg leading-8">
        <RichText text={row.typicalError.explanation} />
      </p>

      <ol className="flex flex-col gap-3">
        {LOOP_STEPS.map((label, i) => {
          const status = i < step ? "done" : i === step ? "current" : "todo";
          return (
            <li key={label} className="flex items-center gap-3" aria-current={status === "current" ? "step" : undefined}>
              <StepCircle status={status} label={i + 1} size="sm" onPaper />
              <span className={`text-base ${status === "current" ? "font-bold" : status === "todo" ? "text-ink-muted" : ""}`}>{label}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-auto flex flex-col gap-3 pt-2">
        {step === 0 && (
          <button type="button" onClick={() => setStep(1)} className="bs-btn-primary self-start">
            Iniziamo dal termine
          </button>
        )}

        {step === 1 && (
          <>
            <label htmlFor={`giro-ridillo-${row.n}`} className="font-bold">
              Che cosa fa l’{row.typicalError.term}? Dillo a voce alta, poi scrivilo.
            </label>
            <textarea
              id={`giro-ridillo-${row.n}`}
              rows={3}
              value={ridillo}
              onChange={(e) => setRidillo(e.target.value)}
              className="w-full rounded-control border-2 border-control bg-paper px-4 py-3 text-base text-ink"
            />
            <button type="button" onClick={() => setStep(2)} disabled={!ridillo.trim()} className="bs-btn-primary self-start">
              Avanti
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label htmlFor={`giro-rifai-${row.n}`} className="font-bold">
              Ritraduci la riga {row.n}
            </label>
            <input
              id={`giro-rifai-${row.n}`}
              value={redo}
              onChange={(e) => setRedo(e.target.value)}
              className="h-12 w-full rounded-control border-2 border-control bg-paper px-4 text-base text-ink"
            />
            {redoWrong && (
              <p role="status" className="text-base">
                Non ancora. Prova così: «{row.reference}»
              </p>
            )}
            <button type="button" onClick={checkRedo} disabled={!redo.trim()} className="bs-btn-primary self-start">
              Controlla
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <p className="text-base">Ti senti sicuro? Se no, qualche esercizio sull’{row.typicalError.term} ti aiuta.</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => setStep(4)} className="bs-btn-primary">
                Non serve
              </button>
              <Link href={exercisesHref} className="bs-btn-secondary h-14 px-6 text-base">
                Fai gli esercizi
              </Link>
            </div>
          </>
        )}

        {step === 4 && (
          <button type="button" onClick={() => onDone(redo)} className="bs-btn-primary self-start">
            Torna alla versione
          </button>
        )}
      </div>
    </aside>
  );
}
