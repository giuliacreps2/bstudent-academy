import { MONTH_NAMES, DAY_NAMES, addDays, dayOfMonth, monthIndex, weekdayIndex } from "@/lib/dates";
import { HOME_LINKS } from "@/lib/home-links";
import type { HomeExam, HomeFacts, HomeNotice, HomeSeries, HomeTip, HomeTop } from "@/types/home";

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
    const [exam] = coming;
    const next = exam.sessions.find((s) => s.date > today) ?? null;
    return { kind: "rest", exam, next, tomorrow: exam.dueDate === addDays(today, 1) };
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

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** L'episodio a cui è arrivato; al primo accesso (series null) il primo */
export function episodeTip(series: HomeSeries | null): HomeTip {
  if (!series) return { title: "Il primo episodio di Serie", reason: "Una storia breve, in latino.", cover: "series", href: HOME_LINKS.series };
  return {
    title: `${series.title}, episodio\u00a0${series.episode}`,
    reason: `Riprendi · ${series.minutes} min`,
    cover: "series",
    href: series.href,
  };
}

/** Il consiglio del giorno: una lezione, o un episodio se non traduce da troppo */
export function pickTip(facts: HomeFacts, series: HomeSeries | null): HomeTip {
  const days = facts.daysWithoutTranslating;
  if (days >= DAYS_WITHOUT_TRANSLATING[facts.school]) return { ...episodeTip(series), reason: `Non traduci da ${days} giorni.` };
  // Prova non attivata: Impara è chiusa, resta aperta Serie
  if (!facts.trialActive) return episodeTip(series);
  const { from, topic, href } = facts.advice;
  return {
    title: capital(topic),
    reason: from === "lastTopic" ? "È l'ultimo argomento fatto in classe." : "L'ultimo errore era qui.",
    cover: "lesson",
    href,
  };
}

/** «Vuoi fare qualcosa nel frattempo?» Se la prova è oggi o domani non si propone niente. closed: ha detto «No, riposo» */
export function pickIdeas(top: HomeTop, tip: HomeTip, episode: HomeTip, today: string, closed: boolean): HomeTip[] {
  if (top.kind !== "rest" || top.tomorrow || top.exam.dueDate === today || closed) return [];
  return tip.cover === "series" ? [tip] : [tip, episode];
}

/** La finestra che spiega le bustine: solo al primo accesso o nei 7 giorni di prova gratuita */
export const showsPackIntro = ({ firstAccess, freeTrial }: HomeFacts) => firstAccess || freeTrial;

/** Da quanti giorni prima si dice che l'abbonamento scade */
const SUBSCRIPTION_DAYS = 7;

export function pickSubscription({ subscriptionEnds: ends }: HomeFacts, today: string): string | null {
  return ends && ends >= today && ends <= addDays(today, SUBSCRIPTION_DAYS) ? ends : null;
}

/** Quante notifiche si vedono al massimo. TODO (backend): decidere che fine fanno le altre */
const NOTICES_MAX = 10;

const MISSING: Record<HomeFacts["missing"][number], HomeNotice> = {
  school: { id: "school", text: "Non hai ancora detto che scuola fai.", cta: "Aggiungila", href: "/my/account" },
  avatar: { id: "avatar", text: "Non hai ancora scelto l'avatar.", cta: "Sceglilo", href: "/my/character" },
  cover: { id: "cover", text: "Ti manca la copertina del diario.", cta: "Sceglila", href: HOME_LINKS.diary },
};

/** Le notifiche della campanella, dalla più importante. emailClosed: l'ha chiusa oggi */
export function pickNotices(facts: HomeFacts, today: string, emailClosed: boolean): HomeNotice[] {
  const list: HomeNotice[] = [];
  const ends = pickSubscription(facts, today);
  if (ends) list.push({ id: "subscription", text: `L'abbonamento scade ${onDate(ends)}.`, cta: "", href: "" });
  if (facts.emailVerified === false && !emailClosed) {
    list.push({ id: "email", text: "Conferma la tua email.", cta: "Rinvia", href: "" });
  }
  // Prova non attivata: sono aperti solo i primi episodi, uno nuovo non si può guardare
  if (facts.trialActive) {
    for (const n of facts.newEpisodes) {
      list.push({ id: `episode-${n}`, text: `È uscito l'episodio ${n} di Serie.`, cta: "Guardalo", href: HOME_LINKS.series });
    }
  }
  for (const what of ["school", "avatar", "cover"] as const) if (facts.missing.includes(what)) list.push(MISSING[what]);
  return list.slice(0, NOTICES_MAX);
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

/** «il 12 gennaio», «l'8 gennaio» */
export const onDate = (iso: string) => `${vowelDay(iso) ? "l'" : "il "}${dayAndMonth(iso)}`;

/** «giovedì», «il 12 gennaio» */
export function whenDay(iso: string, today: string): string {
  return nearDay(iso, today) ?? onDate(iso);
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
