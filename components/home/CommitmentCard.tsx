import Link from "next/link";
import { AcademicCapIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { IconTile } from "@/components/bs/IconTile";
import { SubjectTag } from "@/components/bs/SubjectTag";
import type { HomeReview } from "@/types/home";

// «Per la scuola»: il compito in classe o l'interrogazione più vicini, con la sessione di Ripasso di oggi.
// Si vede solo se lo studente ne ha segnato uno. Bottone per la sessione, link al riepilogo dei prossimi giorni.
export function CommitmentCard({ review }: { review: HomeReview }) {
  const { dueLabel, kind, subject, topic, todaySession, planHref } = review;
  return (
    <article className="bs-paper flex flex-col gap-4 rounded-paper-lg">
      <div className="flex items-center gap-4">
        <IconTile icon={AcademicCapIcon} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent">
              {dueLabel} · {kind}
            </p>
            <SubjectTag subject={subject} />
          </div>
          <h3 className="font-display text-[22px] font-extrabold leading-7">{topic}</h3>
        </div>
      </div>
      <p className="text-base text-ink-muted">
        Oggi: {todaySession.label} · {todaySession.detail}
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link href={todaySession.href} className="bs-btn-primary">
          Inizia la {todaySession.label}
          <ArrowRightIcon aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </Link>
        <Link href={planHref} className="inline-flex min-h-11 items-center text-sm font-bold text-accent underline underline-offset-4">
          I prossimi giorni
        </Link>
      </div>
    </article>
  );
}
