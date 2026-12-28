import { MONTH_NAMES, DAY_NAMES, addDays, dayOfMonth, monthIndex, weekdayIndex } from "@/lib/dates";
import { HOME_LINKS } from "@/lib/home-links";
import type { HomeExam, HomeFacts, HomeLine, HomeTip, HomeTop } from "@/types/home";

/* =====================================================================
   Cosa si vede in alto nella Home: una cosa sola, la prima che vale (28/12/2026).
   Qui ci sono solo le regole; i fatti arrivano da lib/home-server.
   ===================================================================== */

/** Per quanti giorni dopo la prova si chiede «Com'è andata?» */
const ASK_OUTCOME_DAYS = 7;

/** Giorni senza tradurre dopo i quali il consiglio diventa un episodio di Serie */
const DAYS_WITHOUT_TRANSLATING = { classico: 3, altra: 4 } as const;

/** askClosed: oggi ha già risposto «Non oggi» */
export function pickTop(facts: HomeFacts, today: string, askClosed: boolean): HomeTop {
  const byDate = facts.exams
    .filter((e): e is HomeExam & { dueDate: string } => e.dueDate !== null)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  // 1. Appena passata: la più recente
  const past = byDate.findLast((e) => e.dueDate < today && e.dueDate >= addDays(today, -ASK_OUTCOME_DAYS));
  if (past) return { kind: "outcome", exam: past };

  // 2. Un ripasso oggi, per la verifica più vicina
  const coming = byDate.filter((e) => e.dueDate >= today);
  for (const exam of coming) {
    const session = exam.sessions.find((s) => s.date === today);
    if (session) return { kind: "today", exam, session };
  }

  // 3. Una verifica, ma oggi niente da fare
  if (coming.length > 0) {
    return { kind: "rest", exam: coming[0], next: coming[0].sessions.find((s) => s.date > today) ?? null };
  }

  // 4. Senza data
  const undated = facts.exams.find((e) => e.dueDate === null);
  if (undated) return { kind: "undated", exam: undated };

  // 5. Primo accesso
  if (facts.firstAccess) return { kind: "first" };

  // 6. Torna e non ha verifiche
  if (askClosed) return { kind: "none" };
  return { kind: "ask", sunday: facts.sunday ?? weekdayIndex(today) === 6 };
}

/** Il consiglio del giorno: solo quando oggi non c'è altro da fare */
export function pickTip(facts: HomeFacts, top: HomeTop): HomeTip | null {
  if (top.kind === "outcome" || top.kind === "today" || top.kind === "first") return null;
  const days = facts.daysWithoutTranslating;
  const series = { cta: "Guarda l'episodio", href: HOME_LINKS.series };
  if (days >= DAYS_WITHOUT_TRANSLATING[facts.school]) {
    return { text: `Non traduci da ${days} giorni: c'è un episodio che ti aspetta.`, reason: null, ...series };
  }
  // Prova non attivata: Impara è chiusa, resta aperta Serie
  if (!facts.trialActive) return { text: "C'è un episodio che ti aspetta.", reason: null, ...series };
  const { from, topic, slug } = facts.advice;
  return {
    text: `Oggi ti consiglio: ${topic}.`,
    reason: from === "lastTopic" ? "È l'ultimo argomento fatto in classe." : "L'ultimo errore era qui.",
    cta: "Vai a Impara",
    href: HOME_LINKS.studyTopic(slug),
  };
}

/** La riga piccola: una alla volta. emailClosed: l'ha chiusa oggi */
export function pickLine(facts: HomeFacts, emailClosed: boolean): HomeLine | null {
  if (facts.subscriptionEnds) return { kind: "subscription", date: facts.subscriptionEnds };
  if (facts.emailVerified === false && !emailClosed) return { kind: "email" };
  const what = (["school", "avatar", "cover"] as const).find((w) => facts.missing.includes(w));
  return what ? { kind: "missing", what } : null;
}

/* ---------- Le parole per i giorni ---------- */

const dayAndMonth = (iso: string) => `${dayOfMonth(iso)} ${MONTH_NAMES[monthIndex(iso)].toLowerCase()}`;
/** «l'8» e «l'11», non «il 8» */
const vowelDay = (iso: string) => [8, 11].includes(dayOfMonth(iso));

/** «oggi», «domani», «ieri», «giovedì»; null se è lontano più di 6 giorni */
function nearDay(iso: string, today: string): string | null {
  if (iso === today) return "oggi";
  if (iso === addDays(today, 1)) return "domani";
  if (iso === addDays(today, -1)) return "ieri";
  if (iso > addDays(today, -7) && iso < addDays(today, 7)) return DAY_NAMES[weekdayIndex(iso)].toLowerCase();
  return null;
}

/** «giovedì», «il 12 gennaio» */
export function whenDay(iso: string, today: string): string {
  return nearDay(iso, today) ?? `${vowelDay(iso) ? "l'" : "il "}${dayAndMonth(iso)}`;
}

/** «di giovedì», «del 12 gennaio» */
export function ofDay(iso: string, today: string): string {
  const near = nearDay(iso, today);
  return near ? `di ${near}` : `${vowelDay(iso) ? "dell'" : "del "}${dayAndMonth(iso)}`;
}

/** «la verifica», «l'interrogazione» */
export function theExam(exam: HomeExam): string {
  return exam.kind === "verifica" ? "la verifica" : "l'interrogazione";
}
