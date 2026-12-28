"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ExamPostit, POSTIT_ACTIONS, POSTIT_TEXT, POSTIT_TITLE } from "@/components/home/ExamPostit";
import { Button } from "@/components/journal/Button";
import { HOME_LINKS } from "@/lib/home-links";
import { saveExamOutcome, type ExamOutcome as Outcome } from "@/lib/homeAnswers";
import type { HomeExam } from "@/types/home";

/* =====================================================================
   «Com'è andata?», quando una prova è appena passata.
   Bene o Male → il voto, se vuole → Bene: riposo; Male: «Ci sarà un recupero?». Assente e Saltata vanno dritte lì.
   Si parla della prova, mai del ragazzo: nessun commento al voto e barra di colore neutro.
   ===================================================================== */

const OUTCOMES: { id: Outcome; label: string }[] = [
  { id: "good", label: "Bene" },
  { id: "bad", label: "Male" },
  { id: "absent", label: "Assente" },
  { id: "skipped", label: "Saltata" },
];

type Step = "how" | "grade" | "recovery" | "rest" | "end";

const TITLES: Record<Step, string> = {
  how: "Com'è andata?",
  grade: "Vuoi segnare il voto?",
  recovery: "Ci sarà un recupero?",
  rest: "Goditi il tuo meritato riposo, ci vediamo tra un po'.",
  end: "Va bene, questa è chiusa.",
};

const gradeText = (n: number) => String(n).replace(".", ",");

export function ExamOutcome({ exam, label }: { exam: HomeExam; label: string }) {
  const [step, setStep] = useState<Step>("how");
  const [outcome, setOutcome] = useState<Outcome>("good");
  const [grade, setGrade] = useState(6);
  /** Il voto confermato; null se ha saltato */
  const [confirmed, setConfirmed] = useState<number | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const rangeId = useId();

  // A ogni passo il focus va sulla domanda nuova, non all'arrivo in pagina
  useEffect(() => {
    if (moved.current) title.current?.focus();
  }, [step]);

  const go = (next: Step) => {
    moved.current = true;
    setStep(next);
  };

  const choose = (id: Outcome) => {
    setOutcome(id);
    setConfirmed(null);
    saveExamOutcome({ examId: exam.id, outcome: id, grade: null, recovery: null });
    go(id === "good" || id === "bad" ? "grade" : "recovery");
  };

  const afterGrade = (value: number | null) => {
    setConfirmed(value);
    saveExamOutcome({ examId: exam.id, outcome, grade: value, recovery: null });
    go(outcome === "good" ? "rest" : "recovery");
  };

  const recover = (recovery: boolean) => saveExamOutcome({ examId: exam.id, outcome, grade: confirmed, recovery });

  return (
    <ExamPostit exam={exam} label={label} note={false}>
      <h2 id="urgenza" ref={title} tabIndex={-1} className={`${POSTIT_TITLE} !outline-none ${step === "rest" ? "max-w-[18em] text-balance" : ""}`}>
        {TITLES[step]}
      </h2>

      {step === "how" && (
        <>
          <p className={POSTIT_TEXT}>{exam.topic}</p>
          <div className="mt-5 grid grid-cols-2 gap-2.5 @min-[620px]:mt-auto @min-[620px]:grid-cols-4 @min-[620px]:pt-5">
            {OUTCOMES.map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => choose(o.id)}
                className="min-h-[52px] cursor-pointer rounded-j-control bg-[#fffdf6] px-3 text-[16px] font-bold text-j-ink hover:bg-white"
              >
                {o.label}
              </button>
            ))}
          </div>
        </>
      )}

      {step === "grade" && (
        <>
          <div className="mt-4 flex max-w-[460px] items-center gap-4">
            <label htmlFor={rangeId} className="sr-only">
              Voto
            </label>
            <input
              id={rangeId}
              type="range"
              min={1}
              max={10}
              step={0.5}
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              aria-valuetext={gradeText(grade)}
              className="h-11 min-w-0 flex-1 cursor-pointer accent-j-ink"
            />
            <output htmlFor={rangeId} className="w-14 text-right text-[30px] font-extrabold tabular-nums">
              {gradeText(grade)}
            </output>
          </div>
          <div className={POSTIT_ACTIONS}>
            <Button surface="paper" onClick={() => afterGrade(grade)} className="!min-h-[52px]">
              Conferma
            </Button>
            <Button surface="paper" variant="tertiary" onClick={() => afterGrade(null)} className="font-semibold">
              Salta
            </Button>
            <Back onClick={() => go("how")} />
          </div>
        </>
      )}

      {step === "recovery" && (
        <div className={POSTIT_ACTIONS}>
          <Button href={HOME_LINKS.reviewPlan} surface="paper" onClick={() => recover(true)} className="!min-h-[52px]">
            Sì, prepariamolo <span aria-hidden="true">→</span>
          </Button>
          <Button
            surface="paper"
            variant="tertiary"
            onClick={() => {
              recover(false);
              go("end");
            }}
            className="font-semibold"
          >
            No
          </Button>
          <Back onClick={() => go("how")} />
        </div>
      )}

      {step === "end" && <p className={POSTIT_TEXT}>Quando ne arriva un&apos;altra, la prepariamo un pezzo alla volta.</p>}
    </ExamPostit>
  );
}

function Back({ onClick }: { onClick: () => void }) {
  return (
    <Button surface="paper" variant="tertiary" onClick={onClick} className="font-semibold @min-[620px]:ml-auto">
      Indietro
    </Button>
  );
}
