"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnswerField } from "@/components/missionPlay/ExercisePanel";
import { containsAny, studyExercisesHref, studyPieceHref } from "@/lib/study";
import { markStepDone, useStudyProgress, useTrackVisit } from "@/lib/study-progress";
import { BoxLabel } from "@/components/study/StudyBreadcrumb";
import { StepCircle } from "@/components/study/StepCircle";
import { LATIN_CLASS, RichText } from "@/components/study/RichText";
import type { Answer } from "@/types/missionPlay";
import type { StudyExercise, StudyTopic } from "@/types/study";

type Outcome = { right: boolean; title: string; feedback: string };

const EMPTY_ANSWER: Answer = { selectedAnswerId: null, text: null };

/** Correzione finta, nel browser. TODO (backend): correzione dal server */
function check(exercise: StudyExercise, answer: Answer): Outcome {
  if (exercise.kind === "multiple_choice") {
    const right = answer.selectedAnswerId === exercise.correctOptionId;
    return right
      ? { right, title: "Giusto!", feedback: exercise.rightFeedback }
      : { right, title: "Non ancora.", feedback: exercise.wrongFeedback };
  }
  const text = answer.text ?? "";
  if (containsAny(text, exercise.accepted ?? [])) return { right: true, title: "Giusto!", feedback: exercise.rightFeedback };
  const near = exercise.nearMiss?.find((n) => containsAny(text, n.contains));
  if (near) return { right: false, title: near.title, feedback: near.feedback };
  return { right: false, title: "Non ancora.", feedback: exercise.wrongFeedback };
}

/** Studia05 · Esercizi sui primi tre pezzi. Due errori di fila: si torna al pezzo dove lo studente è inciampato. */
export function StudyExercises({ topic }: { topic: StudyTopic }) {
  const router = useRouter();
  const slug = topic.slug;
  const [progress, save] = useStudyProgress(slug);
  useTrackVisit(slug, studyExercisesHref(slug), "Esercizi");

  const [answer, setAnswer] = useState<Answer>(EMPTY_ANSWER);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [wrongInRow, setWrongInRow] = useState(0);
  const [missedThis, setMissedThis] = useState(false);

  if (!progress) return <div className="min-h-96" />;

  const exercises = topic.exercises;
  const current = exercises.find((e) => !progress.exercises[e.n]) ?? null;
  const total = exercises.length;

  const submit = () => {
    if (!current) return;
    const result = check(current, answer);
    setOutcome(result);
    if (result.right) {
      setWrongInRow(0);
    } else {
      setWrongInRow((n) => n + 1);
      setMissedThis(true);
    }
  };

  const goOn = () => {
    if (!current) return;
    save((p) => ({ ...p, exercises: { ...p.exercises, [current.n]: missedThis ? "right" : "first" } }));
    setAnswer(EMPTY_ANSWER);
    setOutcome(null);
    setMissedThis(false);
  };

  const retry = () => {
    setOutcome(null);
  };

  const toPiece4 = () => {
    markStepDone(slug, "esercizi");
    router.push(studyPieceHref(slug, 4));
  };

  const hasAnswer = current?.kind === "multiple_choice" ? answer.selectedAnswerId !== null : (answer.text ?? "").trim() !== "";
  const backToPiece = current && `${studyPieceHref(slug, current.piece)}?ritorno=esercizi`;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
        {current ? (
          <>
            <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">
              Esercizio {current.n} di {total} · {current.kindLabel}
            </h1>
            {current.prompt && <p className="text-lg text-on-scene">{current.prompt}</p>}
            {current.latin && (
              <p className={`${LATIN_CLASS} text-[30px] leading-10 text-on-scene`} lang="la">
                <RichText text={current.latin} />
              </p>
            )}

            <div className="bs-paper">
              <AnswerField
                key={current.n}
                kind={current.kind}
                options={(current.options ?? []).map((o) => ({ answerId: o.id, text: o.text }))}
                answer={answer}
                onChange={(a) => {
                  setAnswer(a);
                  if (outcome && !outcome.right) setOutcome(null);
                }}
                disabled={outcome?.right === true}
              />
            </div>

            {outcome && (
              <div
                role="status"
                className={`bs-paper flex flex-col gap-2 border-2 ${outcome.right ? "border-success" : "border-accent"}`}
              >
                <p className="text-lg font-bold">{outcome.title}</p>
                <p className="text-base leading-7">
                  <RichText text={outcome.feedback} />
                </p>
                {!outcome.right && wrongInRow >= 2 && (
                  <p className="text-base font-bold">Due di fila: torniamo al pezzo {current.piece} e poi riprovi.</p>
                )}
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              {!outcome && (
                <button type="button" onClick={submit} disabled={!hasAnswer} className="bs-btn-primary">
                  Controlla
                </button>
              )}
              {outcome?.right && (
                <button type="button" onClick={goOn} className="bs-btn-primary">
                  {current.n === total ? "Finisci gli esercizi" : "Avanti"}
                </button>
              )}
              {outcome && !outcome.right && wrongInRow < 2 && (
                <>
                  <button type="button" onClick={retry} className="bs-btn-primary">
                    Riprova
                  </button>
                  <Link href={backToPiece!} className="bs-btn-secondary h-14 border-on-scene px-6 text-base text-on-scene hover:bg-paper/10">
                    Rileggi il pezzo {current.piece}
                  </Link>
                </>
              )}
              {outcome && !outcome.right && wrongInRow >= 2 && (
                <>
                  <Link href={backToPiece!} onClick={() => setWrongInRow(0)} className="bs-btn-primary">
                    Rileggi il pezzo {current.piece}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setWrongInRow(0);
                      retry();
                    }}
                    className="bs-btn-secondary h-14 border-on-scene px-6 text-base text-on-scene hover:bg-paper/10"
                  >
                    Riprova
                  </button>
                </>
              )}
            </div>
          </>
        ) : (
          // Tutti fatti. TODO (Giulia): testo non presente nel wireframe
          <>
            <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">Esercizi fatti</h1>
            <p className="text-lg text-on-scene-muted">
              {Object.values(progress.exercises).filter((v) => v === "first").length} su {total} al primo colpo. Ora la parte più difficile.
            </p>
            <div>
              <button type="button" onClick={toPiece4} className="bs-btn-primary">
                Pezzo 4: particolarità
              </button>
            </div>
          </>
        )}
      </div>

      <aside className="flex flex-col gap-6">
        <section aria-labelledby="gli-esercizi" className="bs-paper flex flex-col gap-4 rounded-paper-lg p-6">
          <BoxLabel id="gli-esercizi">Gli esercizi</BoxLabel>
          <ol className="flex flex-col gap-3">
            {exercises.map((e) => {
              const status = progress.exercises[e.n] ? "done" : e.n === current?.n ? "current" : "todo";
              return (
                <li key={e.n} className="flex items-center gap-3" aria-current={status === "current" ? "step" : undefined}>
                  <StepCircle status={status} size="sm" onPaper />
                  <span className={`text-base ${status === "current" ? "font-bold" : status === "todo" ? "text-ink-muted" : ""}`}>
                    {e.n}. {e.kindLabel}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
        <p className="rounded-paper border-2 border-dashed border-on-scene/30 p-6 text-base text-on-scene">
          Se ne sbagli due di fila, torniamo al pezzo dove sei inciampato e poi riprovi.
        </p>
      </aside>
    </div>
  );
}
