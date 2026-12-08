import { CheckIcon } from "@heroicons/react/24/outline";
import type { HomeRhythm, WeekDay } from "@/types/home";

const LETTERS = ["L", "M", "M", "G", "V", "S", "D"];

// Lo streak (il Ritmo): i giorni di studio di questa settimana, come nella schermata home-notte.
// Qui sì i cerchi: oro con la spunta quando si studia, anello rosa per oggi. Conta i giorni fatti, non quelli persi.
export function RhythmWeek({ week, rhythm, className = "flex" }: { week: WeekDay[]; rhythm: HomeRhythm; className?: string }) {
  const summary =
    rhythm.done === 0
      ? "Ancora nessun giorno"
      : `${rhythm.done} ${rhythm.done === 1 ? "giorno" : "giorni"} di studio su ${rhythm.target}`;

  return (
    <section aria-label={`Il tuo Ritmo: ${summary}`} className={`bs-paper flex-col gap-3 p-4 ${className}`}>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-display text-[15px] font-extrabold">Il tuo Ritmo</h2>
        <span className="text-xs text-ink-muted">{summary}</span>
      </div>
      <ol className="grid grid-cols-7 gap-1">
        {week.map((day, i) => (
          <li key={day.date} className="flex flex-col items-center gap-1">
            {day.studied ? (
              <span aria-label={`${day.name}: fatto`} className="bs-achievement flex size-7 items-center justify-center rounded-full">
                <CheckIcon aria-hidden="true" className="size-4" strokeWidth={3} />
              </span>
            ) : (
              <span
                aria-label={day.isToday ? `${day.name}: oggi` : day.name}
                className={`size-7 rounded-full ${day.isToday ? "border-[3px] border-today-ink" : "border-2 border-control"}`}
              />
            )}
            <span className={`text-[11px] font-bold ${day.isToday ? "text-today-ink" : "text-ink"}`}>{LETTERS[i]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
