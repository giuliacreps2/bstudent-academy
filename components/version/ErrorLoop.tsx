"use client";

import { useState } from "react";
import { containsAny } from "@/lib/study";
import { StepCircle } from "@/components/study/StepCircle";
import { RichText } from "@/components/study/RichText";
import { Button } from "@/components/journal/Button";
import { Sheet } from "@/components/journal/Sheet";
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
    <Sheet as="aside" variant="photocopy" labelledBy={`giro-${row.n}`} className="flex h-full flex-col gap-5">
      <p id={`giro-${row.n}`} className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-correction">
        Frase {row.n}: rivediamola
      </p>
      <p className="text-lg leading-8">
        <RichText text={row.typicalError.explanation} />
      </p>

      <ol className="flex flex-col gap-3">
        {LOOP_STEPS.map((label, i) => {
          const status = i < step ? "done" : i === step ? "current" : "todo";
          return (
            <li key={label} className="flex items-center gap-3" aria-current={status === "current" ? "step" : undefined}>
              <StepCircle status={status} label={i + 1} size="sm" onPaper />
              <span className={`text-base ${status === "current" ? "font-bold" : status === "todo" ? "text-j-ink-muted" : ""}`}>{label}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-auto flex flex-col gap-3 pt-2">
        {step === 0 && (
          <Button surface="paper" onClick={() => setStep(1)} className="self-start">
            Iniziamo dal termine
          </Button>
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
              className="w-full rounded-j-control border-2 border-j-ink/25 bg-j-photocopy px-4 py-3 text-base text-j-ink"
            />
            <Button surface="paper" onClick={() => setStep(2)} disabled={!ridillo.trim()} className="self-start">
              Avanti
            </Button>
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
              className="h-12 w-full rounded-j-control border-2 border-j-ink/25 bg-j-photocopy px-4 text-base text-j-ink"
            />
            {redoWrong && (
              <p role="status" className="text-base text-j-correction">
                Non ancora. Prova così: «{row.reference}»
              </p>
            )}
            <Button surface="paper" onClick={checkRedo} disabled={!redo.trim()} className="self-start">
              Controlla
            </Button>
          </>
        )}

        {step === 3 && (
          <>
            <p className="text-base">Ti senti sicuro? Se no, qualche esercizio sull’{row.typicalError.term} ti aiuta.</p>
            <div className="flex flex-wrap gap-3">
              <Button surface="paper" onClick={() => setStep(4)}>
                Non serve
              </Button>
              <Button surface="paper" variant="tertiary" href={exercisesHref}>
                Fai gli esercizi
              </Button>
            </div>
          </>
        )}

        {step === 4 && (
          <Button surface="paper" onClick={() => onDone(redo)} className="self-start">
            Torna alla versione
          </Button>
        )}
      </div>
    </Sheet>
  );
}
