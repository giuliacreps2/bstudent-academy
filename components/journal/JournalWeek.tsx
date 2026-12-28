"use client";

import { StickyNote } from "lucide-react";
import { Button } from "@/components/journal/Button";
import { useState } from "react";
import { dayOfMonth, monthLabel } from "@/lib/dates";
import { subjectColor } from "@/components/journal/subject";
import type { WeekDay } from "@/types/home";

/* =====================================================================
   Calendario della Home Journal (tavola 06).
   - Sotto ogni giorno al massimo un segno: giallo per verifica o compito,
     pallino nel colore della materia per un ripasso, un foglietto per una nota. Vince il giallo.
   - Oggi resta bianco pieno. I giorni sono bottoni (aria-pressed): il giorno scelto
     apre sotto la riga una striscia tono su tono con i dettagli. All'inizio è scelto oggi.
   ===================================================================== */

type Mark = "due" | "review" | "note" | null;

function markOf(day: WeekDay): Mark {
  if (day.isDue || day.task?.kind === "due") return "due";
  if (day.task?.kind === "review") return "review";
  if (day.notes > 0) return "note";
  return null;
}

function DayMark({ day }: { day: WeekDay }) {
  const mark = markOf(day);
  if (mark === "due")
    return <span className="block h-1.5 w-4 rounded-[2px] bg-j-postit" />;
  if (mark === "review")
    return (
      <span
        className={`block size-2 rounded-full ${day.isToday ? "ring-1 ring-[var(--latino-700)]" : ""}`}
        style={{ background: subjectColor(day.task?.subject) }}
      />
    );
  if (mark === "note")
    return <StickyNote size={13} />;
  return null;
}

function notesLabel(n: number) {
  return n === 1 ? "1 nota" : `${n} note`;
}

/** Testo per gli screen reader: giorno e cosa c'è */
function dayAria(day: WeekDay): string {
  const parts = [`${day.name} ${dayOfMonth(day.date)}`];
  if (day.isToday) parts.push("oggi");
  const mark = markOf(day);
  if (mark === "due")
    parts.push(
      `${day.task?.label ?? "Verifica"}${day.task?.topic ? `: ${day.task.topic}` : ""}`,
    );
  if (day.task?.kind === "review")
    parts.push(`Ripasso${day.task.topic ? `: ${day.task.topic}` : ""}`);
  if (day.notes > 0) parts.push(notesLabel(day.notes));
  return parts.join(", ");
}

function DayDetails({ day }: { day: WeekDay }) {
  const items: React.ReactNode[] = [];
  if (day.task) {
    const due = day.task.kind === "due";
    items.push(
      <span key="task" className="inline-flex items-center gap-1.5">
        {due ? (
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-3.5 rounded-[2px] bg-j-postit"
          />
        ) : (
          <span
            aria-hidden="true"
            className="inline-block size-2 rounded-full"
            style={{ background: subjectColor(day.task.subject) }}
          />
        )}
        {day.task.label}
        {day.task.topic ? ` · ${day.task.topic}` : ` · ${day.task.detail}`}
      </span>,
    );
  }
  if (day.notes > 0) {
    items.push(
      <span key="notes" className="inline-flex items-center gap-1.5">
        <StickyNote aria-hidden="true" size={14} />
        {notesLabel(day.notes)}
      </span>,
    );
  }
  return (
    <div
      id="giorno-dettagli"
      role="region"
      aria-live="polite"
      aria-label={`Dettagli di ${day.name} ${dayOfMonth(day.date)}`}
      className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-j-note bg-j-note py-1.5 pl-4 pr-2 text-[16px] md:pl-5 md:pr-3 text-j-on-night"
    >
      <span className="hidden text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted md:inline">
        {day.short} {dayOfMonth(day.date)}
      </span>
      {items.length > 0 ? (
        items
      ) : (
        <span className="text-j-on-night-muted">Niente in programma</span>
      )}
      {/* Oggi: «Cambia gli impegni»; gli altri giorni con impegni: «Modifica gli impegni»; i giorni vuoti
          non hanno link (il calendario si apre da «Vedi il calendario» sopra).
          TODO: non c'è ancora una pagina per gestire gli impegni: il link va al calendario, la più vicina */}
      {(day.isToday || items.length > 0) && (
        <Button
          href={`/my/calendar?giorno=${day.date}`}
          variant="tertiary"
          className="ml-auto text-[14px] font-semibold underline underline-offset-4"
        >
          {/* Sul telefono si vede solo il verbo */}
          <span>
            {day.isToday ? "Cambia" : "Modifica"}
            <span className="sr-only md:not-sr-only"> gli impegni</span>
          </span>
        </Button>
      )}
    </div>
  );
}

export function JWeek({ days }: { days: WeekDay[] }) {
  const todayDate = days.find((d) => d.isToday)?.date ?? days[0]?.date;
  const [selected, setSelected] = useState(todayDate);
  const current = days.find((d) => d.date === selected) ?? days[0];
  if (!current) return null;

  return (
    <section aria-label="La tua settimana" className="flex flex-col gap-2">
      {/* Mese e anno correnti; il link diretto al calendario */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-[17px] font-extrabold text-j-on-night">
          {monthLabel(todayDate ?? current.date)}
        </p>
        <Button
          href="/my/calendar"
          variant="tertiary"
          className="-mr-2 text-[15px] font-semibold underline underline-offset-4"
        >
          Vedi il calendario
        </Button>
      </div>
      <ol className="grid grid-cols-7 gap-1.5 md:gap-2">
        {days.map((day) => {
          const pressed = day.date === selected;
          return (
            <li key={day.date}>
              <button
                type="button"
                aria-pressed={pressed}
                aria-controls="giorno-dettagli"
                aria-label={dayAria(day)}
                onClick={() => setSelected(day.date)}
                className={`flex min-h-[67px] w-full flex-col items-center justify-center gap-0.5 rounded-[16px] py-2 md:min-h-[76px] ${
                  day.isToday
                    ? "bg-j-photocopy text-j-ink"
                    : pressed
                      ? "bg-j-note-solid text-j-on-night ring-2 ring-inset ring-j-on-night-muted"
                      : "bg-j-note text-j-on-night hover:bg-j-note-solid"
                }`}
              >
                <span
                  className={`text-[11px] font-semibold uppercase ${day.isToday ? "text-j-ink" : "text-j-on-night-muted"}`}
                >
                  {day.isToday ? "Oggi" : day.short}
                </span>
                <span className="text-[19px] font-extrabold leading-tight">
                  {dayOfMonth(day.date)}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-3 items-center justify-center"
                >
                  <DayMark day={day} />
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <DayDetails day={current} />
    </section>
  );
}
