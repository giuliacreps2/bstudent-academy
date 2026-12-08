import Link from "next/link";
import { ArrowRightIcon, CalendarDaysIcon, AcademicCapIcon } from "@heroicons/react/24/outline";
import { IconTile } from "@/components/bs/IconTile";
import { SubjectTag } from "@/components/bs/SubjectTag";
import type { HomeCommitment } from "@/types/home";

// Card dell'impegno più vicino. Tutta la card è un solo link (nel test molti toccavano la card):
// il «bottone» dentro è uno span con lo stile del primario, niente altri elementi cliccabili.
// Il piano dei giorni sta nella settimana (WeekPlan), non qui.
export function CommitmentCard({ commitment }: { commitment: HomeCommitment }) {
  const { dueLabel, kind, subject, title, description, todayAction } = commitment;
  return (
    <Link
      href={todayAction.href}
      aria-label={`${dueLabel}, ${kind}: ${title}. ${todayAction.label}`}
      className="bs-paper flex flex-col gap-4 rounded-paper-lg"
    >
      <div className="flex items-center gap-4">
        <IconTile icon={AcademicCapIcon} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent">
              {dueLabel} · {kind}
            </p>
            <SubjectTag subject={subject} />
          </div>
          <p className="font-display text-[22px] font-extrabold leading-7">{title}</p>
        </div>
      </div>
      <p className="text-base text-ink-muted">{description}</p>
      <span className="bs-btn-primary w-full">
        {todayAction.label}
        <ArrowRightIcon aria-hidden="true" className="size-5" strokeWidth={2.5} />
      </span>
    </Link>
  );
}

// Primo accesso (o nessun impegno): la card principale chiede la verifica in arrivo.
export function SetupStudyCard() {
  return (
    <section className="bs-paper flex flex-col gap-4 rounded-paper-lg">
      <div className="flex items-center gap-4">
        <IconTile icon={CalendarDaysIcon} />
        <div className="flex flex-col gap-1">
          <h3 className="font-display text-[22px] font-extrabold leading-7">Hai una verifica in arrivo?</h3>
          <p className="text-base text-ink-muted">Scrivila qui: la Home ti dirà cosa studiare.</p>
        </div>
      </div>
      <Link href="/my/calendar" className="bs-btn-primary w-full">
        Imposta il tuo studio
        <ArrowRightIcon aria-hidden="true" className="size-5" strokeWidth={2.5} />
      </Link>
    </section>
  );
}
