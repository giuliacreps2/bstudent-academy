"use client";

import Link from "next/link";
import { BsLinkButton } from "@/components/bs/BsButton";
import { studyDoneHref, studyTopicHref } from "@/lib/study";
import { useStudyProgress, useTrackVisit } from "@/lib/study-progress";
import { BoxLabel } from "@/components/study/StudyBreadcrumb";
import { StepCircle } from "@/components/study/StepCircle";
import type { StudyTopic } from "@/types/study";

/** Studia08 · Fine argomento: riepilogo, «Hai rafforzato», Quaderno e il prossimo argomento */
export function TopicDone({ topic }: { topic: StudyTopic }) {
  const slug = topic.slug;
  const [progress] = useStudyProgress(slug);
  useTrackVisit(slug, studyDoneHref(slug), "Fatto");

  if (!progress) return <div className="min-h-96" />;

  const firstTry = Object.values(progress.exercises).filter((v) => v === "first").length;
  const rows = [
    { title: `I ${topic.pieces.length} pezzi`, note: "ridetti con parole tue" },
    { title: "Esercizi", note: `${firstTry} su ${topic.exercises.length} al primo colpo` },
    { title: "Versione", note: topic.version.shortTitle },
    { title: "Domande a catena", note: `${progress.chainRight.length} su ${topic.chain.questions.length}` },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-8 lg:col-span-2">
        <ul className="flex flex-col">
          {rows.map((r) => (
            <li key={r.title} className="grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-6 border-b border-on-scene/20 py-4">
              <StepCircle status="done" />
              <span className="text-lg font-bold text-on-scene">{r.title}</span>
              <span className="text-base text-on-scene-muted">{r.note}</span>
            </li>
          ))}
        </ul>

        {/* TODO (backend): punti per skill veri (Gamification); per ora quelli del wireframe */}
        <section aria-labelledby="rafforzato" className="bs-paper flex flex-col gap-3 rounded-paper-lg p-6">
          <BoxLabel id="rafforzato">Hai rafforzato</BoxLabel>
          <p className="flex flex-wrap gap-x-10 gap-y-2 text-lg">
            {topic.strengthened.map((s) => (
              <span key={s.skill}>
                <strong>{s.skill}</strong> +{s.points} punti
              </span>
            ))}
          </p>
        </section>

        <Link href="/my/notebook" className="self-start text-lg font-bold text-on-scene underline underline-offset-4">
          Lo ritrovi nei tuoi appunti, nel Quaderno
        </Link>
      </div>

      <aside aria-labelledby="prossimo" className="bs-paper flex min-h-[420px] flex-col gap-4 rounded-paper-lg border-2 border-ink p-6">
        <BoxLabel id="prossimo">Prossimo argomento</BoxLabel>
        <h2 className="font-display text-[26px] font-extrabold leading-8">{topic.next.title}</h2>
        {topic.next.note && <p className="text-lg leading-8 text-ink-muted">{topic.next.note}</p>}
        <div className="mt-auto flex flex-col gap-3">
          <BsLinkButton href={studyTopicHref(topic.next.slug)} block>
            Inizia il prossimo
          </BsLinkButton>
          <Link href="/my/dashboard" className="bs-btn-secondary h-14 w-full text-base">
            Torna alla Home
          </Link>
        </div>
      </aside>
    </div>
  );
}
