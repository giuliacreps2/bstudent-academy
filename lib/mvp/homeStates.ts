import { addDays } from "@/lib/dates";
import { HOME_LINKS } from "@/lib/home-links";
import { FREE_TRIAL, TRIAL_ACTIVE } from "@/lib/mvp/trial";
import { HOME_FILLING_PACK, HOME_FIRST_PACKS, HOME_ONE_PACK, HOME_PACKS } from "@/lib/mvp/home";
import type { HomeExam, HomeFacts, HomeSession } from "@/types/home";

/* =====================================================================
   I dati finti degli stati della Home, tutti qui. Chi decide cosa si vede è lib/homeTop.
   TODO (backend): fatti veri al posto di defaultFacts.
   In sviluppo ?stato= sceglie i fatti. Più parole separate da virgola si sommano (?stato=torna,email):
   se valgono più stati vince l'ordine di lib/homeTop, come nella realtà.
   ===================================================================== */

const VERSION_WORK = { what: "Oggi traduci le [righe 7–12] della versione di Cesare.", duration: "circa 1 ora" };
const QUESTIONS_WORK = { what: "Oggi la prof ti fa le domande su [Cesare].", duration: "circa 20 minuti" };

/** Giorni da oggi: -1 ieri, 2 dopodomani */
function exam(
  today: string,
  userId: number,
  { kind = "verifica", due, sessions = [] }: { kind?: HomeExam["kind"]; due: number | null; sessions?: number[] },
): HomeExam {
  const dueDate = due === null ? null : addDays(today, due);
  const work = kind === "verifica" ? VERSION_WORK : QUESTIONS_WORK;
  return {
    // Un id per studente e per giorno: un'altra data è un'altra verifica, con la sua nota
    id: `mock-${userId}-${kind}-${dueDate ?? "senza-data"}`,
    kind,
    subject: "Latino",
    topic: kind === "verifica" ? "Ablativo assoluto" : "De bello Gallico",
    dueDate,
    sessions: sessions.map((day, i): HomeSession => ({ date: addDays(today, day), n: i + 1, total: sessions.length, ...work })),
  };
}

// TODO (Giulia): il participio perfetto non ha ancora i pezzi; quando ci sono, qui il link va al pezzo giusto
const BASE: HomeFacts = {
  exams: [],
  firstAccess: false,
  sunday: null,
  school: "classico",
  daysWithoutTranslating: 1,
  advice: { from: "lastTopic", topic: "il participio perfetto", href: HOME_LINKS.studyTopic("participio-perfetto") },
  subscriptionEnds: null,
  emailVerified: null,
  missing: [],
  newEpisodes: [],
  trialActive: TRIAL_ACTIVE,
  freeTrial: FREE_TRIAL,
  packs: HOME_PACKS,
};

const FIRST_ACCESS: Partial<HomeFacts> = { firstAccess: true, packs: HOME_FIRST_PACKS };

type Change = (today: string, userId: number) => Partial<HomeFacts>;

const STATES: Record<string, Change> = {
  passata: (t, u) => ({ exams: [exam(t, u, { due: -1 })] }),
  "passata-interrogazione": (t, u) => ({ exams: [exam(t, u, { kind: "interrogazione", due: -1 })] }),
  oggi: (t, u) => ({ exams: [exam(t, u, { due: 3, sessions: [0, 1, 2] })] }),
  "oggi-interrogazione": (t, u) => ({ exams: [exam(t, u, { kind: "interrogazione", due: 3, sessions: [0, 1, 2] })] }),
  pausa: (t, u) => ({ exams: [exam(t, u, { due: 4, sessions: [-1, 2, 3] })] }),
  domani: (t, u) => ({ exams: [exam(t, u, { due: 1, sessions: [-3, -2, -1] })] }),
  "senza-data": (t, u) => ({ exams: [exam(t, u, { due: null })] }),
  primo: () => FIRST_ACCESS,
  torna: () => ({}),
  errore: () => ({ advice: { from: "lastError", topic: "l'ablativo assoluto", href: HOME_LINKS.studyPiece("ablativo-assoluto", 1) } }),
  domenica: () => ({ sunday: true }),
  "serie-classico": () => ({ school: "classico", daysWithoutTranslating: 3 }),
  "serie-altre": () => ({ school: "altra", daysWithoutTranslating: 4 }),
  // Col ripasso di oggi, per vedere l'avviso sopra al post-it
  abbonamento: (t, u) => ({ ...STATES.oggi(t, u), subscriptionEnds: addDays(t, 7) }),
  email: () => ({ emailVerified: false }),
  scuola: () => ({ missing: ["school"] }),
  avatar: () => ({ missing: ["avatar"] }),
  copertina: () => ({ missing: ["cover"] }),
  episodio: () => ({ newEpisodes: [4] }),
  notifiche: () => ({ emailVerified: false, newEpisodes: [4], missing: ["school", "avatar", "cover"] }),
  // 13 in tutto: se ne vedono 10
  "notifiche-tante": () => ({
    emailVerified: false,
    newEpisodes: [12, 11, 10, 9, 8, 7, 6, 5, 4],
    missing: ["school", "avatar", "cover"],
  }),
  prova: () => ({ trialActive: false, freeTrial: false }),
  abbonato: () => ({ freeTrial: false }),
  riempimento: () => ({ packs: HOME_FILLING_PACK }),
  bustina: () => ({ packs: HOME_ONE_PACK }),
  bustine: () => ({ packs: HOME_PACKS }),
};

/** I fatti scelti con ?stato=, solo in sviluppo; null se non c'è o non è valido */
export function previewFacts(value: unknown, today: string, userId: number): HomeFacts | null {
  if (process.env.NODE_ENV === "production" || typeof value !== "string") return null;
  const names = value.split(",").filter((n) => Object.hasOwn(STATES, n));
  if (names.length === 0) return null;
  return names.reduce<HomeFacts>(
    (facts, name) => {
      const change = STATES[name](today, userId);
      return {
        ...facts,
        ...change,
        exams: [...facts.exams, ...(change.exams ?? [])],
        missing: [...facts.missing, ...(change.missing ?? [])],
      };
    },
    // Negli stati scelti a mano l'email è confermata e non è domenica, se non lo si chiede
    { ...BASE, emailVerified: true, sunday: false },
  );
}

/** Senza ?stato=: chi non ha mai fatto niente è al primo accesso, gli altri vedono la verifica di esempio */
export function defaultFacts(first: boolean, today: string, userId: number): HomeFacts {
  return { ...BASE, ...(first ? FIRST_ACCESS : STATES.oggi(today, userId)) };
}
