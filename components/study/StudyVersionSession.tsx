"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { studyChainHref, studyExercisesHref, studyVersionHref } from "@/lib/study";
import { markStepDone, useStudyProgress, useTrackVisit } from "@/lib/study-progress";
import { VersionStepper } from "@/components/version/VersionStepper";
import { VersionContextView } from "@/components/version/VersionContextView";
import { VersionTranslation } from "@/components/version/VersionTranslation";
import { Button } from "@/components/journal/Button";
import type { StudyTopic } from "@/types/study";

/**
 * Versione di Studia: le stesse schermate del Ripasso (Ripasso04 contesto, Ripasso05 traduzione).
 * Riaprendo si riparte dalla prima riga non ancora giusta (README §5).
 * TODO (Giulia): lo stepper del wireframe ha anche «Errori» e «Consigli», ma la chiusura del Ripasso
 * (Ripasso06) in Studia non c'è: qui «Errori» si accende durante il giro sull'errore e si passa poi alle domande a catena.
 */
export function StudyVersionSession({ topic }: { topic: StudyTopic }) {
  const router = useRouter();
  const slug = topic.slug;
  const [progress, save] = useStudyProgress(slug);
  const [readingContext, setReadingContext] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  useTrackVisit(slug, studyVersionHref(slug), "Versione");

  if (!progress) return <div className="min-h-96" />;

  const showContext = readingContext || !progress.versionContextSeen;
  const finish = () => {
    markStepDone(slug, "versione");
    router.push(studyChainHref(slug));
  };

  return (
    <div className="flex flex-col gap-8">
      <VersionStepper current={showContext ? 0 : reviewOpen ? 2 : 1} />
      {showContext ? (
        <VersionContextView
          version={topic.version}
          action={
            <Button
              surface="paper"
              size="lg"
              onClick={() => {
                setReadingContext(false);
                save((p) => ({ ...p, versionContextSeen: true }));
              }}
            >
              Inizia a tradurre <span aria-hidden="true">→</span>
            </Button>
          }
        />
      ) : (
        <VersionTranslation
          version={topic.version}
          answers={progress.versionAnswers}
          rightRows={progress.versionRight}
          onAnswer={(n, text) => save((p) => ({ ...p, versionAnswers: { ...p.versionAnswers, [n]: text } }))}
          onRight={(n) => save((p) => (p.versionRight.includes(n) ? p : { ...p, versionRight: [...p.versionRight, n] }))}
          onReadContext={() => setReadingContext(true)}
          onReviewChange={setReviewOpen}
          exercisesHref={studyExercisesHref(slug)}
          finish={
            <Button surface="paper" size="lg" onClick={finish}>
              Alle domande a catena <span aria-hidden="true">→</span>
            </Button>
          }
        />
      )}
    </div>
  );
}
