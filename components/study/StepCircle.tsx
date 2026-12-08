import { CheckIcon } from "@heroicons/react/24/outline";

export type StepStatus = "done" | "current" | "todo";

/**
 * Cerchio di un passo (Studia02, stepper, elenco degli esercizi):
 * fatto = pieno con il gradiente dei traguardi, in corso = anello pieno, da fare = anello tenue.
 * onPaper: sulle card chiare invece che sullo sfondo.
 */
export function StepCircle({
  status,
  label,
  size = "md",
  onPaper = false,
}: {
  status: StepStatus;
  /** Numero dentro il cerchio (stepper); senza, il cerchio è vuoto */
  label?: string | number;
  size?: "sm" | "md";
  onPaper?: boolean;
}) {
  const box = size === "sm" ? "size-8 text-sm" : "size-10 text-base";
  if (status === "done") {
    return (
      <span aria-hidden="true" className={`bs-achievement flex ${box} shrink-0 items-center justify-center rounded-full font-bold`}>
        {label ?? <CheckIcon className="size-5" strokeWidth={3} />}
      </span>
    );
  }
  const ring =
    status === "current"
      ? onPaper
        ? "border-accent text-accent"
        : "border-on-scene text-on-scene"
      : onPaper
        ? "border-control text-ink-muted"
        : "border-on-scene/40 text-on-scene-muted";
  return (
    <span aria-hidden="true" className={`flex ${box} shrink-0 items-center justify-center rounded-full border-2 font-bold ${ring}`}>
      {label}
    </span>
  );
}
