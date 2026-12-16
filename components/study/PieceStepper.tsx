import { Fragment } from "react";
import { PIECE_STEPPER } from "@/lib/study";
import { StepCircle } from "@/components/study/StepCircle";

/**
 * Stepper dei pezzi (Studia04–Studia06): Che cos'è? · Come si forma · Come si traduce · Esercizi · Particolarità.
 * current: indice da 0 a 4; quelli prima sono fatti.
 */
export function PieceStepper({ current }: { current: number }) {
  return (
    <nav aria-label="Passi dell’argomento" className="overflow-x-auto">
      <ol className="flex min-w-max items-center gap-3">
        {PIECE_STEPPER.map((label, i) => {
          const status = i < current ? "done" : i === current ? "current" : "todo";
          return (
            <Fragment key={label}>
              {i > 0 && <li aria-hidden="true" className="h-0.5 w-8 rounded-full bg-white/25" />}
              <li className="flex items-center gap-2" aria-current={status === "current" ? "step" : undefined}>
                <StepCircle status={status} label={i + 1} size="sm" />
                <span className={`text-base ${status === "current" ? "font-bold text-j-on-night" : "text-j-on-night-muted"}`}>{label}</span>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
