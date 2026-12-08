"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { studyChainHref, studyDoneHref } from "@/lib/study";
import { markStepDone, saveProgress, useStudyProgress, useTrackVisit } from "@/lib/study-progress";
import { BoxLabel } from "@/components/study/StudyBreadcrumb";
import { LATIN_CLASS, RichText } from "@/components/study/RichText";
import type { StudyTopic } from "@/types/study";

/**
 * Studia07 · Domande a catena: una frase della versione e domande che arrivano una alla volta;
 * ognuna si apre solo dopo la risposta giusta alla precedente.
 */
export function ChainQuestions({ topic }: { topic: StudyTopic }) {
  const router = useRouter();
  const slug = topic.slug;
  const [progress] = useStudyProgress(slug);
  useTrackVisit(slug, studyChainHref(slug), "Domande a catena");
  // Risposta sbagliata scelta sulla domanda aperta (indice dell'opzione)
  const [wrong, setWrong] = useState<number | null>(null);

  if (!progress) return <div className="min-h-96" />;

  const questions = topic.chain.questions;
  const answered = progress.chainRight;
  const currentIndex = questions.findIndex((_, i) => !answered.includes(i));

  const choose = (qi: number, oi: number) => {
    if (questions[qi].options[oi].correct) {
      setWrong(null);
      saveProgress(slug, (p) => (p.chainRight.includes(qi) ? p : { ...p, chainRight: [...p.chainRight, qi] }));
    } else {
      setWrong(oi);
    }
  };

  const finish = () => {
    markStepDone(slug, "domande");
    saveProgress(slug, (p) => ({ ...p, done: true }));
    router.push(studyDoneHref(slug));
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="bs-sheet">
        <p className={`${LATIN_CLASS} text-[28px] leading-10`} lang="la">
          <RichText text={topic.chain.sentence} />
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <ol className="flex flex-col gap-6 lg:col-span-2">
          {questions.map((q, qi) => {
            if (currentIndex !== -1 && qi > currentIndex) return null;
            const done = answered.includes(qi);
            const right = q.options.find((o) => o.correct)!;
            if (done) {
              return (
                <li key={qi} className="flex flex-col gap-3">
                  <p className="text-lg font-bold text-on-scene">
                    {qi + 1}. {q.question}
                  </p>
                  <p className="flex flex-wrap items-center gap-4">
                    <span className="rounded-row border-2 border-on-scene px-4 py-2 text-base text-on-scene">{right.text}</span>
                    <span className="font-bold text-on-scene">✓ Giusto</span>
                  </p>
                  {right.feedback && <p className="text-base text-on-scene-muted">{right.feedback}</p>}
                </li>
              );
            }
            return (
              <li key={qi} className="bs-paper flex flex-col gap-4 border-2 border-accent p-6">
                <p id={`domanda-${qi}`} className="text-lg font-bold">
                  {qi + 1}. {q.question}
                </p>
                <div role="group" aria-labelledby={`domanda-${qi}`} className="flex flex-wrap gap-3">
                  {q.options.map((o, oi) => (
                    <button
                      key={o.text}
                      type="button"
                      onClick={() => choose(qi, oi)}
                      aria-pressed={wrong === oi}
                      className={`inline-flex min-h-11 items-center rounded-full border-2 px-5 text-base ${
                        wrong === oi ? "border-accent text-accent" : "border-control hover:bg-paper-sunk"
                      }`}
                    >
                      {o.text}
                    </button>
                  ))}
                </div>
                {wrong !== null && (
                  <p role="status" className="text-base">
                    Non proprio. {q.options[wrong].feedback}
                  </p>
                )}
              </li>
            );
          })}
          {currentIndex === -1 && (
            // TODO (Giulia): il wireframe non mostra il bottone dopo l'ultima domanda
            <li>
              <button type="button" onClick={finish} className="bs-btn-primary">
                Avanti
              </button>
            </li>
          )}
        </ol>

        <aside aria-labelledby="perche-domande" className="flex flex-col gap-3 self-start rounded-paper border-2 border-dashed border-on-scene/30 p-6">
          <BoxLabel id="perche-domande" onScene>
            Perché queste domande
          </BoxLabel>
          <p className="text-base leading-7 text-on-scene">{topic.chain.why}</p>
        </aside>
      </div>
    </div>
  );
}
