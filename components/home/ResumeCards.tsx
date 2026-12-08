import { BoltIcon, BookOpenIcon, MapIcon } from "@heroicons/react/24/outline";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { AchievementBar } from "@/components/bs/AchievementBar";
import { BsDisabledButton, BsLinkButton } from "@/components/bs/BsButton";
import { IconTile } from "@/components/bs/IconTile";
import type { HomeChallenge, HomeMission } from "@/types/home";

/** Card secondaria con icona grande, testo e bottone secondario in fondo */
export function SmallCard({
  icon,
  title,
  children,
  action,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  children: ReactNode;
  action: ReactNode;
}) {
  return (
    <article className="bs-paper flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <IconTile icon={icon} />
        <h3 className="font-display text-[17px] font-extrabold leading-[22px]">{title}</h3>
      </div>
      <div className="flex flex-col gap-2 text-sm text-ink-muted">{children}</div>
      <div className="mt-auto pt-1">{action}</div>
    </article>
  );
}

export function ChallengeCard({ challenge }: { challenge: HomeChallenge }) {
  const left = Math.max(0, challenge.target - challenge.passedToday);
  return (
    <SmallCard
      icon={BoltIcon}
      title={`Sfida del giorno · ${challenge.passedToday} di ${challenge.target}`}
      action={
        <BsLinkButton href="/my/exercises" variant="secondary" block>
          {challenge.passedToday > 0 ? "Riprendi" : "Vai in Palestra"}
        </BsLinkButton>
      }
    >
      <p>
        {challenge.completed
          ? "Fatta! Puoi continuare ad allenarti in Palestra."
          : challenge.passedToday > 0
            ? `Supera altri ${left} esercizi: +1 vita`
            : `${challenge.target} esercizi in Palestra: +1 vita`}
      </p>
    </SmallCard>
  );
}

export function MissionCard({
  mission,
  noLives,
  backAt,
}: {
  mission: HomeMission;
  noLives: boolean;
  backAt: string | null;
}) {
  const hasSteps = mission.stepsDone !== null && mission.stepsTotal !== null;
  return (
    <SmallCard
      icon={MapIcon}
      title={noLives ? `${mission.title} · in pausa` : "Riprendi la missione"}
      action={
        noLives ? (
          <BsDisabledButton block>{backAt ? `Alle ${backAt}` : "Quando tornano le vite"}</BsDisabledButton>
        ) : (
          <BsLinkButton href={mission.href} variant="secondary" block>
            Riprendi
          </BsLinkButton>
        )
      }
    >
      <p>
        {noLives ? "Nessuna vita persa: riparti quando tornano." : `${mission.subjectName} · ${mission.title}`}
      </p>
      {hasSteps && (
        <>
          <AchievementBar done={mission.stepsDone!} total={mission.stepsTotal!} label="Tappe della missione" />
          <p>
            Tappa {mission.stepsDone} di {mission.stepsTotal}
          </p>
        </>
      )}
    </SmallCard>
  );
}

/** Primo accesso: Corsi e Palestra «se vuoi dare un'occhiata» */
export function ExploreCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <SmallCard
        icon={BookOpenIcon}
        title="Corsi"
        action={
          <BsLinkButton href="/my/courses" variant="secondary" block>
            Guarda i corsi
          </BsLinkButton>
        }
      >
        <p>Latino · Percorso d&apos;ingresso, gratis</p>
      </SmallCard>
      <SmallCard
        icon={BoltIcon}
        title="Palestra"
        action={
          <BsLinkButton href="/my/exercises" variant="secondary" block>
            Vai in Palestra
          </BsLinkButton>
        }
      >
        <p>Esercizi brevi per allenarti</p>
      </SmallCard>
    </div>
  );
}
