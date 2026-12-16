import { Fragment } from "react";
import { StepCircle } from "@/components/study/StepCircle";

/** Stepper della sessione sulla versione (Ripasso04–Ripasso06): Contesto · Traduzione · Errori · Consigli */
export const VERSION_STEPS = ["Contesto", "Traduzione", "Errori", "Consigli"] as const;

export function VersionStepper({ current }: { current: number }) {
  return (
    <nav aria-label="Passi della versione" className="overflow-x-auto">
      <ol className="flex min-w-max items-center gap-3">
        {VERSION_STEPS.map((label, i) => {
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
