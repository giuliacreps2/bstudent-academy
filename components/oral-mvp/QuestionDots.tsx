import { AaButton } from "@/components/flow/AaButton";
import { RoundButton } from "@/components/flow/Flow";

/* Interrogazione 3b, 3c, 3d: la testata con i cerchi delle domande sul testo.
   Fatta ✓, quella di adesso in bianco, le altre chiuse 🔒 (una sblocca l'altra). */

export function QuestionDots({ total, current, back }: { total: number; current: number; back: string }) {
  return (
    <header className="flex items-center gap-1.5 min-[390px]:gap-2">
      <RoundButton kind="back" label="Indietro" href={back} />
      <ol aria-label={`Domanda ${current} di ${total}`} className="flex min-w-0 flex-1 items-center justify-center gap-1.5 min-[390px]:gap-2">
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1;
          const done = n < current;
          const now = n === current;
          return (
            <li
              key={n}
              aria-current={now ? "step" : undefined}
              className={`flex size-10 items-center justify-center rounded-full text-[16px] font-extrabold ${
                done ? "bg-j-control" : now ? "bg-[#fff] text-j-ink" : "border-[1.5px] border-j-control"
              }`}
            >
              {done ? (
                <>
                  <span aria-hidden="true">✓</span>
                  <span className="sr-only">Domanda {n}: fatta</span>
                </>
              ) : now ? (
                n
              ) : (
                <>
                  <span aria-hidden="true" className="text-[14px]">
                    🔒
                  </span>
                  <span className="sr-only">Domanda {n}: chiusa</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
      <AaButton />
    </header>
  );
}
