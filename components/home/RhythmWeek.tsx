import { CheckIcon } from "@heroicons/react/24/outline";
import type { HomeRhythm, WeekDay } from "@/types/home";

const LETTERS = ["L", "M", "M", "G", "V", "S", "D"];

// Il Ritmo: i giorni di studio di questa settimana. Trasparente sullo sfondo (niente fondo card, bordo, ombra)
// e non cliccabile: si guarda e basta. Un po' di spazio sotto lo stacca da quello che segue. Oro con la spunta quando si studia, anello pieno per oggi,
// tratteggio per gli altri giorni. Conta i giorni fatti, non quelli persi.
export function RhythmWeek({
  week,
  rhythm,
  first,
  className = "flex",
}: {
  week: WeekDay[];
  rhythm: HomeRhythm;
  /** Primo accesso: la riga che spiega quando si accende */
  first: boolean;
  className?: string;
}) {
  const summary =
    rhythm.done === 0
      ? "ancora nessun giorno"
      : `${rhythm.done} ${rhythm.done === 1 ? "giorno" : "giorni"} di studio su ${rhythm.target}`;

  return (
    <section aria-label={`Il tuo ritmo: ${summary}`} className={`cursor-default flex-col gap-3 pb-4 text-on-scene ${className}`}>
      <h2 className="text-xs font-bold uppercase tracking-[0.08em]">Il tuo ritmo</h2>
      <ol className="grid grid-cols-7 gap-1">
        {week.map((day, i) => (
          <li key={day.date} className="flex flex-col items-center gap-1">
            {day.studied ? (
              <span aria-label={`${day.name}: fatto`} className="bs-achievement flex size-8 items-center justify-center rounded-full">
                <CheckIcon aria-hidden="true" className="size-4" strokeWidth={3} />
              </span>
            ) : (
              <span
                aria-label={day.isToday ? `${day.name}: oggi` : day.name}
                className={`size-8 rounded-full ${day.isToday ? "border-[3px] border-on-scene" : "border-2 border-dashed border-on-scene/40"}`}
              />
            )}
            <span className={`text-[11px] font-bold ${day.isToday ? "text-on-scene" : "text-on-scene-muted"}`}>{LETTERS[i]}</span>
          </li>
        ))}
      </ol>
      {first && <p className="text-sm text-on-scene-muted">Si accende dal primo giorno in cui studi.</p>}
    </section>
  );
}
