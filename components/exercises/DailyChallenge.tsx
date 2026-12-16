import { Button } from "@/components/journal/Button";
import { Note } from "@/components/journal/Note";
import { ProgressBar } from "@/components/journal/ProgressBar";

export interface DailyChallengeProps {
  completedSteps: number;
  totalSteps: number;
  rewardLabel: string; // es. "esercizi completati"
  href: string;
  /** Materia attiva, per il colore della barra */
  subject?: string | null;
}

/** Sfida giornaliera (kit Journal): nota tono su tono con la barra della materia. Testi invariati. */
export function DailyChallenge({ completedSteps, totalSteps, rewardLabel, href, subject = null }: DailyChallengeProps) {
  return (
    <Note
      label="🔥 Sfida giornaliera"
      labelId="sfida-giornaliera"
      action={
        <Button href={href} variant="tertiary" className="font-semibold underline underline-offset-4">
          Allenati <span aria-hidden="true">→</span>
        </Button>
      }
    >
      <p className="text-[15px] text-j-on-night-muted">Completa gli esercizi di oggi e ottieni una ricompensa speciale!</p>
      <div className="mt-4">
        <ProgressBar
          variant="subject"
          subject={subject ?? undefined}
          value={completedSteps}
          max={totalSteps}
          label={rewardLabel}
          valueText={`${completedSteps} su ${totalSteps} ${rewardLabel}`}
          showCount
        />
        <p className="mt-1 text-[14px] text-j-on-night-muted">{rewardLabel}</p>
      </div>
    </Note>
  );
}
