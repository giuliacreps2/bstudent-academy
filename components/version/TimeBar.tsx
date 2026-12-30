import { StepBar } from "@/components/flow/Flow";

/* Il tempo di «Traduce»: una barra che si riempie, con sopra i minuti che scorrono.
   Finito il tempo è rossa e conta quelli in più: si può continuare a scrivere. */

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function TimeBar({ seconds, total }: { /** Sotto zero: il tempo in più */ seconds: number; total: number }) {
  const over = seconds <= 0;
  return (
    <div className="@container">
      <div className="mb-1.5 flex items-baseline justify-between gap-3 text-[15px] font-bold leading-tight!">
        {/* Se accanto non c’è posto (telefono con «Aa» grande) restano i minuti */}
        <p className="mb-0! @max-[184px]:sr-only">{over ? "Tempo finito" : "Tempo rimasto"}</p>
        <p role="timer" className="mb-0! whitespace-nowrap text-[17px] tabular-nums">
          {over ? `+${clock(-seconds)}` : clock(seconds)}
        </p>
      </div>
      <StepBar value={Math.min(total, total - seconds)} max={total} label="Tempo passato" timeUp={over} />
      {/* Lo screen reader lo dice una volta sola */}
      <p role="status" className="sr-only">
        {over ? "Tempo finito. Puoi continuare a scrivere." : ""}
      </p>
    </div>
  );
}
