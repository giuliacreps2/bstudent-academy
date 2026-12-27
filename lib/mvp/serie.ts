import type { RichText } from "@/components/flow/Correction";

/* =====================================================================
   Serie (flusso 08, mockup/serie): dati di esempio, tutti qui. Testi copiati dai mockup del 27/12/2026.
   Per la beta una serie sola, «Battaglie», 12 episodi: gratis i primi 3, poi 3 frasi ogni 3 episodi.
   ===================================================================== */

export const S = "/my/series";
export const SERIES_ROUTES = {
  cover: S,
  episode: `${S}/episodio`,
  ended: `${S}/ferma`,
  invite: `${S}/invito`,
  translate: `${S}/traduce`,
  error: `${S}/errore`,
  fork: `${S}/bivio`,
  unlocked: `${S}/sbloccati`,
  episodes: `${S}/episodi`,
  saturday: `${S}/sabato`,
  end: `${S}/fine`,
  nextSeries: `${S}/prossima`,
  words: `${S}/parole`,
  study: "/my/study",
  home: "/my/dashboard",
  // TODO (DOMANDE.md): Diario 8 «Bustine» e Diario 10 «Cambia» sono nel branch del Diario
  diary: "/my/diary",
} as const;

export const SERIES = { title: "Battaglie", subtitle: "12 episodi da 1 o 2 minuti", total: 12 };

/** Come si vede un episodio nella griglia */
export type EpisodeState = "seen" | "next" | "open" | "locked";
export type Episode = { n: number; state: EpisodeState };

const grid = (states: Partial<Record<number, EpisodeState>>): Episode[] =>
  Array.from({ length: SERIES.total }, (_, i) => ({ n: i + 1, state: states[i + 1] ?? "locked" }));

/** Serie 1 e computer: visti 1 e 2, da guardare il 3 */
export const GRID_EP3 = grid({ 1: "seen", 2: "seen", 3: "next" });
/** Serie 6a: sbloccati 4, 5 e 6 */
export const GRID_EP4 = grid({ 1: "seen", 2: "seen", 3: "seen", 4: "next", 5: "open", 6: "open" });

export const EPISODE_LABEL: Record<EpisodeState, string> = {
  seen: "visto",
  next: "da guardare",
  open: "da guardare",
  locked: "bloccato",
};

export const COVER = { progress: "Episodio 3 di 12", value: 3, cta: "▶ Guarda l’episodio 3", unlock: "Traduci 3 frasi per sbloccare 4, 5 e 6" };

export type EpisodeScene = { n: number; title: string; progress: number; word?: { latin: string; meaning: string }; lead?: string };
export const EPISODES: Record<"ep2" | "ep3" | "ep4", EpisodeScene> = {
  ep3: { n: 3, title: "I nemici alle porte", progress: 0.58, word: { latin: "acies", meaning: "l’esercito schierato" }, lead: "I nemici sono davanti al campo. Come va a finire?" },
  ep2: { n: 2, title: "La spia", progress: 1 },
  ep4: { n: 4, title: "Il comandante", progress: 0.12 },
};
export const SCENE = { episodes: "☰ Episodi", next: "Prossimo episodio →", all: "Tutti gli episodi", unlockNext: "Traduci 3 frasi per sbloccare 7, 8 e 9" };

export const INVITE = {
  eyebrow: "Fine episodio 3",
  title: "Vuoi sapere come continua?",
  text: "Traduci 3 frasi in latino e sblocchi subito gli episodi 4, 5 e 6.",
  locked: [4, 5, 6],
  cta: "Traduci e sblocca →",
  back: "Rivedi gli episodi",
};

export const TRANSLATE = {
  step: "Frase 2 di 3",
  label: "La storia continua",
  sentences: ["Hostes castra oppugnant.", "Milites, clamore audito, arma capiunt.", "Dux aciem ante portam instruit."],
  active: 1,
  draft: "I soldati,",
  forgot: "Non ricordi una parola?",
  rewatch: "▶ Rivedila nel video",
  cta: "Controlla",
};

export const ERROR = {
  title: "Ci sei quasi",
  written: ["I soldati prendono le armi ", { text: "con un grido ascoltato", mark: "error" }, "."] as RichText,
  retry: "Riprova tu",
  why: [
    { text: "Clamore audito", mark: "latin" },
    " è un ablativo assoluto: racconta una cosa successa prima. Che cosa sentono i soldati, prima di prendere le armi?",
  ] as RichText,
  cta: "Controlla di nuovo",
};

export const FORK = {
  eyebrow: "La serie ti aspetta",
  title: "Per andare avanti ti manca una regola",
  lead: "Hai sbagliato due volte la stessa frase. Succede: c’è dentro un ablativo assoluto.",
  steps: [
    { title: "Ripassi l’ablativo assoluto", text: "3 minuti in Studia" },
    { title: "Riprovi la frase", text: "Torni qui, la frase ti aspetta" },
    { title: "Sblocchi gli episodi 4, 5 e 6", text: "E la storia continua" },
  ],
  cta: "Vai a Studia, ti bastano 3 minuti →",
  later: "Ora no, ricordamelo tra 2 ore",
};

export const UNLOCKED = {
  eyebrow: "3 frasi tradotte",
  title: "Sbloccati!",
  episodes: [4, 5, 6],
  text: "La storia riparte da dove l’hai lasciata.",
  pack: { text: "Bustina: 3 episodi su 12", fill: 3 / 12 },
  cta: "▶ Guarda l’episodio 4",
};

export const SATURDAY = {
  eyebrow: "Fine episodio 6",
  lead: "Gli episodi 7, 8 e 9 escono",
  day: "sabato",
  pack: { text: "Bustina: 6 episodi su 12", fill: 6 / 12 },
  cta: "Avvisami sabato",
  words: "Rivedi le tue parole",
};

export const END = {
  eyebrow: "Battaglie · 12 episodi su 12",
  sticker: "🛡️",
  closed: { title: "Hai finito la serie!", text: "12 episodi su 12. La bustina è tua.", cta: "Strappala", later: "La apro dopo" },
  open: { title: "Lo scudo è tuo!", text: "Dove lo attacchi?", cta: "Attaccalo nel diario →", later: "Lo attacco dopo" },
  words: "Rivedi le tue parole",
};

export const NEXT_SERIES = { eyebrow: "Serie", lead: "La prossima serie esce", day: "sabato", cta: "Avvisami sabato", again: "Riguarda Battaglie" };

export const WORDS = {
  eyebrow: "Zaino · quaderni",
  title: "Le mie parole",
  count: "Latino · 9 parole",
  search: "Cerca una parola",
  groups: [
    {
      title: "Battaglie, episodio 3",
      words: [
        { latin: "acies", meaning: "l’esercito schierato" },
        { latin: "clamor", meaning: "il grido" },
        { latin: "instruere", meaning: "schierare" },
      ],
    },
    {
      title: "Battaglie, episodio 2",
      words: [
        { latin: "dux", meaning: "il comandante" },
        { latin: "porta", meaning: "la porta" },
        { latin: "arma", meaning: "le armi" },
      ],
    },
  ],
  tip: "Tocca ▶ per rivedere la parola nel video.",
  // TODO (DOMANDE.md): il mockup dice 9 parole ma ne mostra 6
};
