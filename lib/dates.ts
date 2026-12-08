// Date del calendario dello studente: giorni come stringhe yyyy-mm-dd nel fuso dell'Italia, settimana da lunedì.
// Usate dalla Home (fila dei giorni) e dalla pagina Calendario, così mostrano sempre gli stessi giorni e lo stesso mese.

export const DAY_NAMES = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
export const DAY_SHORT = ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"];
export const MONTH_NAMES = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];
export const MONTH_SHORT = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];

const ISO_DAY = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const ISO_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

/** yyyy-mm-dd nel fuso dell'Italia */
export function isoDate(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(d);
}

/** Oggi, yyyy-mm-dd, nel fuso dell'Italia */
export function todayIso(): string {
  return isoDate(new Date());
}

export function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** 0 = lunedì … 6 = domenica */
export function weekdayIndex(iso: string): number {
  return (new Date(`${iso}T12:00:00Z`).getUTCDay() + 6) % 7;
}

export function dayOfMonth(iso: string): number {
  return Number(iso.slice(8, 10));
}

/** 0 = gennaio … 11 = dicembre */
export function monthIndex(iso: string): number {
  return Number(iso.slice(5, 7)) - 1;
}

/** «Dicembre 2026» da yyyy-mm o yyyy-mm-dd */
export function monthLabel(iso: string): string {
  return `${MONTH_NAMES[monthIndex(iso)]} ${iso.slice(0, 4)}`;
}

/** «Martedì 8 dicembre» */
export function longDayLabel(iso: string): string {
  return `${DAY_NAMES[weekdayIndex(iso)]} ${dayOfMonth(iso)} ${MONTH_NAMES[monthIndex(iso)].toLowerCase()}`;
}

/** Il giorno se è una data valida (yyyy-mm-dd), altrimenti null */
export function parseIsoDay(value: unknown): string | null {
  if (typeof value !== "string" || !ISO_DAY.test(value)) return null;
  // 2026-02-31 passa la regex ma non esiste: lo scarto se la data «scivola» nel mese dopo
  return addDays(value, 0) === value ? value : null;
}

/** Il mese se è valido (yyyy-mm), altrimenti null */
export function parseIsoMonth(value: unknown): string | null {
  return typeof value === "string" && ISO_MONTH.test(value) ? value : null;
}

/** Mese prima o dopo: yyyy-mm */
export function addMonths(month: string, delta: number): string {
  const d = new Date(`${month}-01T12:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + delta);
  return d.toISOString().slice(0, 7);
}

/** Le settimane del mese, da lunedì a domenica, con i giorni del mese prima e dopo per riempire le righe */
export function monthGrid(month: string): string[][] {
  const first = `${month}-01`;
  const start = addDays(first, -weekdayIndex(first));
  const weeks: string[][] = [];
  for (let day = start; day.slice(0, 7) <= month || weeks.length === 0; ) {
    const week = Array.from({ length: 7 }, (_, i) => addDays(day, i));
    weeks.push(week);
    day = addDays(day, 7);
    if (day.slice(0, 7) > month) break;
  }
  return weeks;
}
