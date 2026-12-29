/* =====================================================================
   Il tempo come anello, alla maniera di Apple Watch: si svuota e dentro ci sono i minuti che restano (i secondi nell'ultimo).
   Finito il tempo diventa rosso e conta i minuti in più, senza lampeggiare: si può continuare a scrivere.
   ===================================================================== */

const R = 42;
const LENGTH = 2 * Math.PI * R;

export function TimerRing({ seconds, total }: { /** Sotto zero: il tempo in più */ seconds: number; total: number }) {
  const over = seconds <= 0;
  const inSeconds = !over && seconds < 60;
  const value = over ? `+${Math.floor(-seconds / 60) + 1}` : inSeconds ? seconds : Math.ceil(seconds / 60);
  const left = over ? 1 : Math.min(1, seconds / total);
  const unit = inSeconds ? "sec" : "min";
  return (
    <div className="flex items-center gap-3">
      <p className="hidden text-[15px] font-bold md:block">{over ? "Tempo finito" : "Tempo rimasto"}</p>
      <div role="timer" aria-label={over ? `Tempo finito, ${value} minuti` : `Tempo rimasto: ${value} ${inSeconds ? "secondi" : "minuti"}`} className="relative size-[68px] shrink-0 md:size-[84px]">
        <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full -rotate-90">
          <circle cx="50" cy="50" r={R} fill="none" strokeWidth="12" className={over ? "stroke-j-time-up/30" : "stroke-j-postit/20"} />
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={LENGTH}
            strokeDashoffset={LENGTH * (1 - left)}
            className={`transition-[stroke-dashoffset] duration-1000 ease-linear motion-reduce:transition-none ${over ? "stroke-j-time-up" : "stroke-j-postit"}`}
          />
        </svg>
        <p aria-hidden="true" className="absolute inset-0 mb-0! flex flex-col items-center justify-center font-extrabold tracking-normal!">
          <span className="text-[22px] leading-none! tabular-nums md:text-[28px]">{value}</span>
          <span className="text-[12px] leading-none!">{unit}</span>
        </p>
      </div>
      {/* Lo screen reader lo dice una volta sola */}
      <p role="status" className="sr-only">
        {over ? "Tempo finito. Puoi continuare a scrivere." : ""}
      </p>
    </div>
  );
}
