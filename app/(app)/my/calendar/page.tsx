import Link from "next/link";
import { CalendarDaysIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { IconTile } from "@/components/bs/IconTile";
import {
  DAY_SHORT,
  addMonths,
  dayOfMonth,
  longDayLabel,
  monthGrid,
  monthLabel,
  parseIsoDay,
  parseIsoMonth,
  todayIso,
} from "@/lib/dates";

// Calendario: la sezione dove si gestiscono gli impegni (verifiche, versioni) e il piano di studio.
// Per ora il mese con i giorni veri (stesse date della Home, fuso dell'Italia) e il giorno scelto, ancora senza impegni.
// ?giorno=yyyy-mm-dd apre un giorno (dalla Home), ?mese=yyyy-mm sfoglia i mesi.
// TODO: impegni e piano del giorno quando il backend li avrà; requisiti della pagina da definire con Giulia
// (blueprint Percorsi e impegni §17.1).
// TODO dopo la beta: «Collega Google Calendar» e stato del collegamento. La sincronizzazione (token, consenso,
// feed iCal) è nel backend: blueprint Percorsi e impegni §17.2. Qui solo il bottone e lo stato.
export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<{ giorno?: string; mese?: string }>;
}) {
  const { giorno, mese } = await searchParams;
  const today = todayIso();
  const selected = parseIsoDay(giorno) ?? today;
  const month = parseIsoMonth(mese) ?? selected.slice(0, 7);
  const weeks = monthGrid(month);
  const isCurrentMonth = month === today.slice(0, 7);
  const prev = addMonths(month, -1);
  const next = addMonths(month, 1);

  const dayHref = (date: string) =>
    date.slice(0, 7) === month ? `/my/calendar?giorno=${date}` : `/my/calendar?giorno=${date}&mese=${date.slice(0, 7)}`;
  const monthHref = (m: string) => `/my/calendar?giorno=${selected}&mese=${m}`;

  return (
    <div className="flex w-full flex-col gap-6">
      <h1 className="font-display text-[28px] font-extrabold leading-[34px] text-on-scene">Calendario</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        <section
          aria-label={`Calendario di ${monthLabel(month)}`}
          className="bs-paper flex min-w-0 flex-col gap-4 p-4 md:col-span-2 md:p-6"
        >
          <div className="flex items-center justify-between gap-2">
            <Link
              href={monthHref(prev)}
              aria-label={`Mese prima: ${monthLabel(prev)}`}
              className="flex size-10 items-center justify-center rounded-full hover:bg-paper-sunk"
            >
              <ChevronLeftIcon aria-hidden="true" className="size-5" strokeWidth={2.5} />
            </Link>
            <div className="flex flex-col items-center">
              <h2 className="font-display text-xl font-extrabold">{monthLabel(month)}</h2>
              {!isCurrentMonth && (
                <Link
                  href={`/my/calendar?giorno=${today}`}
                  className="text-sm font-bold text-accent underline-offset-4 hover:underline"
                >
                  Torna a oggi
                </Link>
              )}
            </div>
            <Link
              href={monthHref(next)}
              aria-label={`Mese dopo: ${monthLabel(next)}`}
              className="flex size-10 items-center justify-center rounded-full hover:bg-paper-sunk"
            >
              <ChevronRightIcon aria-hidden="true" className="size-5" strokeWidth={2.5} />
            </Link>
          </div>

          <table className="w-full table-fixed border-separate border-spacing-1">
            <thead>
              <tr>
                {DAY_SHORT.map((d) => (
                  <th
                    key={d}
                    scope="col"
                    className="pb-1 text-center text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted"
                  >
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week) => (
                <tr key={week[0]}>
                  {week.map((date) => {
                    const inMonth = date.slice(0, 7) === month;
                    const isToday = date === today;
                    const isSelected = date === selected;
                    return (
                      <td key={date} className="p-0">
                        <Link
                          href={dayHref(date)}
                          aria-label={`${longDayLabel(date)}${isToday ? ", oggi" : ""}`}
                          aria-current={isSelected ? "date" : undefined}
                          className={`flex h-11 w-full items-center justify-center rounded-row text-base font-bold md:h-14 ${
                            isSelected ? "bg-today text-today-ink" : "hover:bg-paper-sunk"
                          } ${inMonth ? "" : "text-ink-muted opacity-50"}`}
                        >
                          <span
                            className={`flex size-9 items-center justify-center rounded-full ${
                              isToday ? "border-[3px] border-today-ink" : ""
                            }`}
                          >
                            {dayOfMonth(date)}
                          </span>
                        </Link>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section aria-labelledby="giorno-scelto" className="flex min-w-0 flex-col gap-3">
          <h2 id="giorno-scelto" className="font-display text-[17px] font-extrabold text-on-scene">
            {selected === today ? `Oggi · ${longDayLabel(selected)}` : longDayLabel(selected)}
          </h2>
          <div className="bs-paper flex flex-col items-start gap-3 p-4">
            <IconTile icon={CalendarDaysIcon} size="sm" />
            <p className="font-display text-[17px] font-extrabold">Niente in programma</p>
            <p className="text-sm text-ink-muted">
              Qui vedrai verifiche, versioni e cosa studiare in questo giorno. Gli impegni arrivano presto.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
