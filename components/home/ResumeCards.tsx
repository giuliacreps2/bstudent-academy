import { BoltIcon, BookOpenIcon } from "@heroicons/react/24/outline";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { BsLinkButton } from "@/components/bs/BsButton";
import { IconTile } from "@/components/bs/IconTile";
import type { HomeDailyExercise, HomeStudyResume } from "@/types/home";

/** Card secondaria: icona, etichetta, titolo, testo e bottone secondario in fondo */
export function SmallCard({
  icon,
  label,
  title,
  children,
  action,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  title: string;
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <article className="bs-paper flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <IconTile icon={icon} size="sm" />
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent">{label}</p>
          <h3 className="font-display text-[17px] font-extrabold leading-[22px]">{title}</h3>
        </div>
      </div>
      <div className="flex flex-col gap-2 text-sm text-ink-muted">{children}</div>
      <div className="mt-auto pt-1">{action}</div>
    </article>
  );
}

/** Studia: l'argomento in corso, al pezzo dove ci si era fermati */
export function StudyResumeCard({ resume }: { resume: HomeStudyResume }) {
  return (
    <SmallCard
      icon={BookOpenIcon}
      label="Studia"
      title={resume.topic}
      action={
        <BsLinkButton href={resume.href} variant="secondary">
          Riprendi
        </BsLinkButton>
      }
    >
      <p>
        Pezzo {resume.pieceIndex} di 4 · {resume.pieceTitle}
      </p>
    </SmallCard>
  );
}

/** Esercizio del giorno: tono calmo, sull'argomento in cui in tanti inciampano */
export function DailyExerciseCard({ exercise }: { exercise: HomeDailyExercise }) {
  return (
    <SmallCard
      icon={BoltIcon}
      label="Esercizio del giorno"
      // TODO: titolo dal backend: «Occhio al …» va bene solo per argomenti come «participio»
      title={`Occhio al ${exercise.topic}`}
      action={
        <BsLinkButton href={exercise.href} variant="secondary">
          Vai in Palestra
        </BsLinkButton>
      }
    >
      <p>Qui in tanti inciampano: uno al giorno basta.</p>
    </SmallCard>
  );
}
