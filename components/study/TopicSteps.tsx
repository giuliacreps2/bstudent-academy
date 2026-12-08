"use client";

import { STUDY_STEPS } from "@/lib/study";
import { useStudyProgress } from "@/lib/study-progress";
import { BsLinkButton } from "@/components/bs/BsButton";
import { StepCircle, type StepStatus } from "@/components/study/StepCircle";
import { BoxLabel } from "@/components/study/StudyBreadcrumb";

/** Studia02 · «Come lo studiamo»: gli 8 passi con il loro stato */
export function TopicSteps({ slug }: { slug: string }) {
  const [progress] = useStudyProgress(slug);
  const done = progress?.stepsDone ?? [];
  const currentIndex = STUDY_STEPS.findIndex((s) => !done.includes(s.key));

  return (
    <section aria-labelledby="come-lo-studiamo" className="flex flex-col gap-3">
      <BoxLabel id="come-lo-studiamo" onScene>
        Come lo studiamo
      </BoxLabel>
      <ol className="flex flex-col">
        {STUDY_STEPS.map((step, i) => {
          const status: StepStatus = done.includes(step.key) ? "done" : i === currentIndex ? "current" : "todo";
          return (
            <li key={step.key} className="grid grid-cols-[auto_1fr] items-center gap-x-6 border-b border-on-scene/20 py-4 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)]">
              <StepCircle status={status} />
              <span className="text-lg font-bold text-on-scene">
                {step.title}
                {status === "done" && <span className="sr-only"> (fatto)</span>}
              </span>
              <span className="col-start-2 text-base text-on-scene-muted sm:col-start-3">{step.note}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/** «Inizia», oppure «Riprendi» se l'argomento è già iniziato */
export function TopicStartButton({ slug }: { slug: string }) {
  const [progress] = useStudyProgress(slug);
  const first = STUDY_STEPS[0].href(slug);
  if (progress?.lastHref) {
    return <BsLinkButton href={progress.lastHref}>Riprendi</BsLinkButton>;
  }
  return <BsLinkButton href={first}>Inizia</BsLinkButton>;
}
