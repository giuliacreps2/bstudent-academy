import Link from "next/link";
import { AcademicCapIcon, ArrowPathIcon, BoltIcon, BookOpenIcon } from "@heroicons/react/24/outline";
import type { ComponentType, SVGProps } from "react";
import type { DayTask, WeekDay } from "@/types/home";
import { MONTH_SHORT, dayOfMonth, monthIndex, monthLabel } from "@/lib/dates";

const TASK_ICON: Record<DayTask["kind"], ComponentType<SVGProps<SVGSVGElement>>> = {
  review: ArrowPathIcon,
  study: BookOpenIcon,
  gym: BoltIcon,
  due: AcademicCapIcon,
};

function dayLabel(day: WeekDay): string {
  const parts = [`${day.name} ${dayOfMonth(day.date)} ${monthLabel(day.date).toLowerCase()}`];
  if (day.isToday) parts.push("oggi");
  if (day.task) parts.push(`${day.task.label}: ${day.task.detail}`);
  parts.push("apri nel Calendario");
  return parts.join(", ");
}

/**
 * Foglietto di un giorno: fascetta col giorno, numero, etichetta della task. Niente cerchi: si consulta, non si spunta.
 * I giorni sono «di vetro» sullo sfondo; solo oggi è un foglio chiaro: l'unico che si accende, grande come gli altri.
 * Oggi usa i colori della carta (paper), chiari su tutti gli sfondi.
 * Etichetta e dettaglio stanno alla stessa altezza in ogni giorno: la riga c'è anche quando è vuota.
 */
function DaySheet({ day }: { day: WeekDay }) {
  const Icon = day.task ? TASK_ICON[day.task.kind] : null;
  const due = day.task?.kind === "due";
  const today = day.isToday;
  const empty = !day.task;
  // L'1 del mese porta il nome del mese nella fascetta, come un calendario da tavolo
  const newMonth = dayOfMonth(day.date) === 1;

  const sheet = today
    ? "border-2 border-[var(--rosa-700)] bg-paper text-ink"
    : `border border-on-scene/25 text-on-scene hover:bg-on-scene/15 ${empty ? "bg-on-scene/5" : "bg-on-scene/10"}`;
  const band = today
    ? "bg-[var(--rosa-700)] text-[var(--avorio-50)]"
    : "bg-on-scene/10 text-on-scene-muted";
  const tag = due
    ? today
      ? "border border-[var(--rosa-700)] text-[var(--rosa-700)]"
      : "border border-[var(--rosa-chiaro)] text-[var(--rosa-chiaro)]"
    : today
      ? "bg-paper-sunk text-ink"
      : "bg-on-scene/15 text-on-scene";

  return (
    <Link
      href={`/my/calendar?giorno=${day.date}`}
      aria-label={dayLabel(day)}
      aria-current={today ? "date" : undefined}
      className={`flex min-h-[96px] w-full flex-col overflow-hidden rounded-row transition-transform md:min-h-[132px] ${today ? "" : "hover:-translate-y-0.5"} ${sheet}`}
    >
      <span className={`py-0.5 text-center text-[10px] font-bold uppercase tracking-[0.08em] md:py-1 ${band}`}>
        {today ? "Oggi" : day.short}
        {newMonth && ` · ${MONTH_SHORT[monthIndex(day.date)]}`}
      </span>
      <span
        className={`pt-1.5 text-center font-display text-lg font-extrabold leading-6 md:pt-3 md:text-2xl md:leading-8 ${
          day.isPast && !today ? "opacity-70" : ""
        }`}
      >
        {dayOfMonth(day.date)}
      </span>
      <span aria-hidden="true" className="flex w-full flex-col items-center gap-1 px-1 pb-2 pt-1.5">
        <span className="flex h-[18px] max-w-full items-center">
          {day.task && Icon && (
            <span className={`inline-flex max-w-full items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-3 ${tag}`}>
              <Icon className="size-3 shrink-0" strokeWidth={2.5} />
              <span className="truncate">{day.task.label}</span>
            </span>
          )}
        </span>
        <span className={`block h-3 w-full truncate text-center text-[10px] leading-3 ${today ? "text-ink-muted" : "text-on-scene-muted"}`}>
          {day.task?.detail}
        </span>
      </span>
    </Link>
  );
}

// Visibilità di ogni giorno per larghezza: il telefono vede la settimana (scorre), da 768px la fila si allunga
// quanto basta a riempire lo spazio senza foglietti stirati.
function dayVisibility(i: number): string {
  if (i < 7) return "flex";
  if (i < 8) return "hidden lg:flex";
  if (i < 10) return "hidden xl:flex";
  if (i < 12) return "hidden 2xl:flex";
  return "hidden";
}

// Il calendario a foglietti, con la task del piano sotto ogni giorno. Ogni giorno apre il Calendario su quel giorno.
// Telefono: «La tua settimana», 7 giorni che scorrono. Tablet e desktop: «La tua organizzazione», con i giorni dopo.
// Senza niente in calendario (primo accesso) sotto la striscia c'è una riga che spiega a cosa serve.
export function WeekPlan({ days, className = "flex" }: { days: WeekDay[]; className?: string }) {
  const empty = days.every((d) => !d.task);
  const today = days.find((d) => d.isToday)?.date ?? days[0].date;
  return (
    <section aria-label="La tua organizzazione" className={`flex-col gap-2 ${className}`}>
      <div className="flex items-start justify-between gap-3 md:items-baseline">
        <h2 className="font-display text-[17px] font-extrabold text-on-scene">
          <span className="md:hidden">La tua settimana</span>
          <span className="hidden md:inline">La tua organizzazione</span>
          {/* Telefono: mese e anno sotto il titolo, così «Calendario ›» resta sulla stessa riga; da 768px accanto */}
          <span className="block text-sm font-bold text-on-scene-muted md:ml-2 md:inline">{monthLabel(today)}</span>
        </h2>
        <Link href="/my/calendar" className="shrink-0 whitespace-nowrap pt-0.5 text-sm font-bold text-on-scene underline-offset-4 hover:underline md:pt-0">
          Calendario ›
        </Link>
      </div>

      <ol className="grid auto-cols-[88px] grid-flow-col gap-2 overflow-x-auto px-0.5 pb-1 pt-2 [scrollbar-width:none] md:grid-flow-row md:grid-cols-7 md:gap-3 md:overflow-visible lg:grid-cols-8 xl:grid-cols-10 2xl:grid-cols-12">
        {days.map((day, i) => (
          <li key={day.date} className={dayVisibility(i)}>
            <DaySheet day={day} />
          </li>
        ))}
      </ol>
      {empty && (
        <p className="text-sm text-on-scene-muted">
          Ancora niente in calendario. Quando segni un compito, qui compaiono i giorni per prepararlo.
        </p>
      )}
    </section>
  );
}
