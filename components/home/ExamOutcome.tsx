"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  ExamPostit,
  POSTIT_ACTIONS,
  POSTIT_TEXT,
  POSTIT_TITLE,
} from "@/components/home/ExamPostit";
import { TipBox } from "@/components/home/TipCard";
import { Button } from "@/components/journal/Button";
import { HOME_LINKS } from "@/lib/home-links";
import {
  saveExamOutcome,
  type ExamOutcome as Outcome,
  type ExamOutcomeAnswer,
} from "@/lib/homeAnswers";
import { theExam } from "@/lib/homeTop";
import type { HomeExam, HomeTip } from "@/types/home";

/* =====================================================================
   «Com'è andata?», quando una prova è appena passata.
   Bene o Male → il voto, se vuole. Poi per tutti una domanda sola: c'è un'altra prova in programma?
   Sì → Ripassa. Per ora no → l'episodio di Serie e «Vuoi che te lo richieda io domenica?».
   Dopo Bene e Male una parola di Giulia, legata alla prova e mai al voto o al ragazzo. Barra di colore neutro.
   ===================================================================== */

const OUTCOMES: { id: Outcome; label: string }[] = [
  { id: "good", label: "Bene" },
  { id: "bad", label: "Male" },
  { id: "absent", label: "Assente" },
  { id: "skipped", label: "Saltata" },
];

type Step = "how" | "grade" | "upcoming" | "later";

const TITLES: Record<Step, string> = {
  how: "Com'è andata?",
  grade: "Vuoi segnare il voto?",
  upcoming:
    "Hai in programma un recupero, un'altra verifica o un'interrogazione?",
  later: "Va bene, ci vediamo tra un po'.",
};

const LATER_GOOD = "Goditi il tuo meritato riposo, ci vediamo tra un po'.";

/** Prima della domanda, solo se la prova l'ha fatta */
function wordAfter(
  outcome: Outcome,
  exam: HomeExam,
): { title: string; text: string } | null {
  const name = theExam(exam);
  if (outcome === "good")
    return {
      title: "🥳Complimenti!",
      text: `${name.charAt(0).toUpperCase()}${name.slice(1)} è andata bene.`,
    };
  if (outcome === "bad") {
    return {
      title: "Non ti preoccupare.",
      text: "Fa parte della vita scolastica. La prossima la prepariamo insieme, un pezzo alla volta.",
    };
  }
  return null;
}

const gradeText = (n: number) => String(n).replace(".", ",");

export function ExamOutcome({
  exam,
  episode,
  label,
}: {
  exam: HomeExam;
  episode: HomeTip;
  label: string;
}) {
  const [step, setStep] = useState<Step>("how");
  const [outcome, setOutcome] = useState<Outcome>("good");
  const [grade, setGrade] = useState(6);
  /** Il voto confermato; null se ha saltato */
  const [confirmed, setConfirmed] = useState<number | null>(null);
  const [askOnSunday, setAskOnSunday] = useState<boolean | null>(null);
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

  const save = (answer: Partial<ExamOutcomeAnswer>) =>
    saveExamOutcome({
      examId: exam.id,
      outcome,
      grade: confirmed,
      upcoming: null,
      askOnSunday: null,
      ...answer,
    });

  const choose = (id: Outcome) => {
    setOutcome(id);
    setConfirmed(null);
    save({ outcome: id, grade: null });
    go(id === "good" || id === "bad" ? "grade" : "upcoming");
  };

  const afterGrade = (value: number | null) => {
    setConfirmed(value);
    save({ grade: value });
    go("upcoming");
  };

  const answerSunday = (yes: boolean) => {
    setAskOnSunday(yes);
    save({ upcoming: false, askOnSunday: yes });
  };

  const word = step === "upcoming" ? wordAfter(outcome, exam) : null;

  return (
    <>
      <ExamPostit exam={exam} label={label} note={false}>
        <h2
          id="urgenza"
          ref={title}
          tabIndex={-1}
          className={`${POSTIT_TITLE} !outline-none ${
            step === "upcoming" && !word
              ? "!text-[24px] text-balance @min-[620px]:!text-[30px]"
              : step === "later"
                ? "max-w-[18em] text-balance"
                : ""
          }`}
        >
          {word
            ? word.title
            : step === "later" && outcome === "good"
              ? LATER_GOOD
              : TITLES[step]}
        </h2>
        {word && (
          <>
            <p className={POSTIT_TEXT}>{word.text}</p>
            <h3 className="mt-4 max-w-[34em] text-balance text-[19px] font-extrabold leading-snug">
              {TITLES.upcoming}
            </h3>
          </>
        )}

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
              <output
                htmlFor={rangeId}
                className="w-14 text-right text-[30px] font-extrabold tabular-nums"
              >
                {gradeText(grade)}
              </output>
            </div>
            <div className={POSTIT_ACTIONS}>
              <Button
                surface="paper"
                onClick={() => afterGrade(grade)}
                className="!min-h-[52px]"
              >
                Conferma
              </Button>
              <Button
                surface="paper"
                variant="tertiary"
                onClick={() => afterGrade(null)}
                className="font-semibold"
              >
                Salta
              </Button>
              <Back onClick={() => go("how")} />
            </div>
          </>
        )}

        {step === "upcoming" && (
          <div className={POSTIT_ACTIONS}>
            <Button
              href={HOME_LINKS.reviewPlan}
              surface="paper"
              onClick={() => save({ upcoming: true })}
              className="!min-h-[52px]"
            >
              Sì <span aria-hidden="true">→</span>
            </Button>
            <Button
              surface="paper"
              variant="tertiary"
              onClick={() => {
                save({ upcoming: false });
                go("later");
              }}
              className="font-semibold"
            >
              Per ora no
            </Button>
            <Back onClick={() => go("how")} />
          </div>
        )}
      </ExamPostit>
      {step === "later" && (
        <TipBox tips={[episode]}>
          <div
            role="status"
            className="mt-3 flex min-h-12 flex-wrap items-center gap-x-4 gap-y-2"
          >
            {askOnSunday === null ? (
              <>
                <p className="text-[17px] font-bold">
                  Vuoi che te lo richieda io domenica?
                </p>
                <span className="flex gap-2">
                  <Button
                    variant="secondary"
                    className="!min-h-11 !bg-j-control !px-5 hover:!bg-j-control-hover"
                    onClick={() => answerSunday(true)}
                  >
                    Sì
                  </Button>
                  <Button
                    variant="secondary"
                    className="!min-h-11 !bg-j-control !px-5 hover:!bg-j-control-hover"
                    onClick={() => answerSunday(false)}
                  >
                    No
                  </Button>
                </span>
              </>
            ) : (
              <p className="text-[17px] font-bold">
                {askOnSunday
                  ? "Va bene, te lo richiedo domenica."
                  : "Va bene, non te lo richiedo."}
              </p>
            )}
          </div>
        </TipBox>
      )}
    </>
  );
}

function Back({ onClick }: { onClick: () => void }) {
  return (
    <Button
      surface="paper"
      variant="tertiary"
      onClick={onClick}
      className="font-semibold @min-[620px]:ml-auto"
    >
      Indietro
    </Button>
  );
}
