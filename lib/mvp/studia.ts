/* =====================================================================
   Studia (flusso 06; mockup/studia): dati di esempio, tutti qui. Testi copiati dai mockup del 27/12/2026.
   5 passi: Il libro, La spiegazione, Prova tu, Livello pro, L'ultimo esercizio (DECISIONI).
   La spiegazione in 3 parti, sempre video → lavagna → a voce. La correzione è quella di Versione.
   Le pagine stanno in /my/lesson: /my/study, la pagina Studia che c'è già, non si tocca.
   ===================================================================== */

import type { RichText } from "@/components/flow/Correction";

const L = "/my/lesson";
export const LESSON_ROUTES = {
  path: L,
  book: `${L}/libro`,
  words: `${L}/parole`,
  whatVideo: `${L}/cosa-e`,
  whatBoard: `${L}/cosa-e/lavagna`,
  whatVoice: `${L}/cosa-e/voce`,
  formVideo: `${L}/forma`,
  formBoard: `${L}/forma/lavagna`,
  formMemory: `${L}/forma/memoria`,
  translateVideo: `${L}/traduce`,
  translateBoard: `${L}/traduce/lavagna`,
  verbs: `${L}/liste/verbi`,
  nouns: `${L}/liste/nomi`,
  noLook: `${L}/liste/senza-guardare`,
  tryIntro: `${L}/prova`,
  trySentences: `${L}/prova/frasi`,
  tryCorrection: `${L}/prova/correzione`,
  tryRight: `${L}/prova/giusto`,
  repeatIntro: `${L}/ripeti`,
  repeatVoice: `${L}/ripeti/voce`,
  pro: `${L}/pro`,
  proCases: `${L}/pro/casi`,
  exercise: `${L}/esercizio`,
  dice: `${L}/esercizio/dado`,
  lines: `${L}/esercizio/righe`,
  linesCorrection: `${L}/esercizio/righe/correzione`,
  toLatin: `${L}/esercizio/latino`,
  toLatinCorrection: `${L}/esercizio/latino/correzione`,
  end: `${L}/fine`,
  basics: `${L}/basi`,
  basicsPassive: `${L}/basi/passivo`,
  basicsRetry: `${L}/basi/riprova`,
  basicsGerund: `${L}/basi/gerundio`,
  basicsModes: `${L}/basi/modi`,
  // Fuori da Studia
  study: "/my/study",
  version: "/my/version/obiettivo",
  diary: "/my/diary",
  diaryEdit: "/my/diary/cambia",
} as const;

const R = LESSON_ROUTES;

export const TOPIC = "Ablativo assoluto";

/** I 5 passi: il numero della barra in alto */
export const STEPS = ["Il libro", "La spiegazione", "Prova tu", "Livello pro", "L’ultimo esercizio"] as const;
export type StepNo = 1 | 2 | 3 | 4 | 5;

export const PATH = {
  eyebrow: "Studia",
  steps: [
    { title: "Il libro", text: "Leggi la pagina e chiarisci le parole difficili" },
    { title: "La spiegazione", text: "Per tre volte: video, lavagna, poi lo dici tu" },
    { title: "Prova tu", text: "Traduci tre frasi, poi ripeti tutto" },
    { title: "Livello pro", text: "I casi particolari che la prof può chiederti" },
    { title: "L’ultimo esercizio", text: "Lo scegli tu, o decide il dado" },
  ],
  cta: "Inizia dal libro →",
  note: "Puoi fermarti dopo ogni passo e riprendere da lì.",
};

export const BOOK = {
  emoji: "📖",
  title: "Apri il tuo libro all’ablativo assoluto",
  text: "Leggi la pagina. Se una parola non ti è chiara, dopo la spieghiamo.",
  cta: "L’ho letta →",
  noBook: "Non ho il libro qui",
};

/** Le parole del libro. Il mockup spiega solo «assoluto» (TODO DOMANDE.md: le altre spiegazioni) */
export const WORDS = {
  title: "Tocca le parole che non ti sono chiare",
  list: [
    { word: "participio" },
    { word: "assoluto", meaning: "Vuol dire «sciolto», staccato dal resto della frase." },
    { word: "concordare" },
    { word: "caso" },
  ] as { word: string; meaning?: string }[],
  open: 1,
  cta: "Avanti, al video →",
};

/** Le 3 parti della spiegazione: le schede sotto la barra */
export const PARTS = ["Che cos’è", "Come si forma", "Come si traduce"] as const;
export type PartNo = 0 | 1 | 2;

export const VIDEO = { emoji: "🏛️", elapsed: "0:40", total: "1:30", progress: 45, transcript: "Leggi la trascrizione" };

export const BOARD_CTA = "Adesso è chiaro →";
export const REWATCH_VIDEO = "Riguardo il video";
export const REWATCH_BOARD = "Riguardo la lavagna";
export const REWATCH_BOARDS = "Riguardo le lavagne";
export const SAID = "L’ho detto →";

export const WHAT_BOARD = {
  latin: "Signo dato",
  question: "quando?",
  main: "milites impetum fecerunt",
  mainLabel: "frase principale",
  note: "Se togli «signo dato», la frase sta in piedi da sola.",
};
export const WHAT_VOICE = {
  title: "Prova a ripetere che cos’è l’ablativo assoluto con parole tue",
  lead: "Spiegalo come a un compagno.",
};
export const FORM_BOARD = {
  formula: ["Nome", "+ Participio", "in ablativo"],
  example: "Esempio",
  latin: "Signo dato",
  meaning: "dato il segnale",
};
export const FORM_MEMORY = { title: "Dilla senza guardare", blanks: [110, 170, 180], voice: "Dilla a voce" };
export const TRANSLATE_BOARD = {
  latin: "Signo dato",
  main: ["Dato", "il segnale"],
  or: "Oppure",
  others: ["Dopo che fu dato il segnale", "Poiché fu dato il segnale"],
};

export const ANNOUNCE = { start: "Inizio →", later: "Torno dopo", tryTitle: "Prova a tradurre", repeatTitle: "Ripeti tutto" };

/** Una frase da tradurre: già fatta (latino + traduzione), da fare (con le parole e il campo) o ancora da fare */
export interface Sentence {
  source: string;
  done?: string;
  words?: [string, string][];
  current?: { label: string; value: string };
}

export const TRY = {
  sentences: [
    { source: "Litteris acceptis, Cicero respondit.", done: "Ricevuta la lettera, Cicerone rispose." },
    { source: "Oppido expugnato, Caesar discessit.", done: "Espugnata la città, Cesare se ne andò." },
    {
      source: "Clamore audito, milites arma capiunt.",
      words: [
        ["clamor", "grido"],
        ["audio", "udire"],
        ["miles", "soldato"],
        ["arma", "armi"],
        ["capio", "prendere"],
      ],
      current: { label: "La tua traduzione", value: "Udito il grido, i soldati" },
    },
  ] as Sentence[],
  cta: "Controlla",
};

export interface CorrectionData {
  written: RichText;
  correction: string;
  why: RichText;
}
export const CORRECTION_TITLE = "Partiamo dal più importante";
export const CORRECTION_CTA = "Ho capito, il prossimo →";
export const ERRORS = { value: 1, max: 3 };

export const TRY_CORRECTION: CorrectionData = {
  written: ["Udito il grido, i soldati ", { text: "prendevano", mark: "error" }, " le armi."],
  correction: "…i soldati prendono le armi.",
  why: [{ text: "Capiunt", mark: "latin" }, " è presente. «Prendevano» sarebbe capiebant."],
};

export const TRY_RIGHT = {
  emoji: "🎉",
  title: "Nessun errore!",
  text: "Tre traduzioni giuste. Adesso ripeti tutto a voce.",
  cta: "Avanti →",
  ai: "Corregge l’AI: può commettere errori.",
  report: "Segnala",
};

export const REPEAT_VOICE = {
  title: "Ripeti l’ablativo assoluto seguendo il metodo di cos’è, come si forma e come hai tradotto",
};

export const PRO = {
  badge: "PRO",
  title: "Non è finita qui!",
  text: "L’ablativo assoluto ha anche un livello pro: 3 casi particolari che la prof può chiederti.",
  cta: "Vai al livello pro →",
  later: "Lo faccio un’altra volta",
};

/** Il mockup ha solo il caso 1 di 3 (TODO DOMANDE.md) */
export const PRO_CASE = {
  count: "Caso 1 di 3",
  title: "A volte il participio non c’è",
  latin: "Cicerone consule",
  rest: ", coniuratio patefacta est.",
  meaning: "Sotto il consolato di Cicerone, la congiura fu scoperta.",
  text: "Il verbo «essere» non ha il participio presente. Restano due nomi in ablativo: Cicerone e la sua carica.",
  cta: "La prossima →",
  later: "Le guardo un’altra volta",
};

export const EXERCISES = [
  { emoji: "📄", title: "Qualche riga", text: "Tre frasi dal latino, col tuo vocabolario di carta.", href: R.lines },
  { emoji: "✍️", title: "Dall’italiano al latino", text: "Tre frasi da scrivere in latino.", href: R.toLatin },
  { emoji: "📜", title: "Una versione intera", text: "Sei frasi, anche in due giorni.", href: R.version },
] as const;

export const EXERCISE = {
  title: "Che esercizio vuoi fare?",
  dice: { emoji: "🎲", title: "Decide il dado", text: "Ne esce uno a caso." },
  tomorrow: "Lo faccio domani",
};

export const DICE = {
  emoji: "🎲",
  title: "Lancia il dado",
  text: "Uno dei tre esercizi, a caso.",
  roll: "Lancia il dado",
  start: "Inizio →",
  choose: "Scelgo io",
};

export const LINES = {
  note: "📖 Le parole cercale sul tuo vocabolario di carta.",
  sentences: [
    { source: "Caesar in Galliam venit.", done: "Cesare arrivò in Gallia." },
    { source: "Obsidibus acceptis, pacem cum finitimis fecit.", current: { label: "La tua traduzione", value: "Ricevuti gli ostaggi," } },
    { source: "Deinde legiones in hiberna duxit." },
  ] as Sentence[],
  hint: "L’ablativo assoluto non è in tutte le frasi.",
};
export const LINES_CORRECTION: CorrectionData = {
  written: ["Poi condusse le legioni ", { text: "in inverno", mark: "error" }, "."],
  correction: "…negli accampamenti invernali.",
  why: [{ text: "Hiberna", mark: "latin" }, " sono gli accampamenti invernali. «Inverno» è hiems."],
};

export const TO_LATIN = {
  sentences: [
    { source: "Presa la città, i Romani se ne andarono.", done: "Urbe capta, Romani discesserunt." },
    {
      source: "Ricevuta la lettera, Cesare partì.",
      words: [
        ["lettera", "litterae"],
        ["ricevere", "accipio"],
        ["partire", "discedo"],
      ],
      current: { label: "In latino", value: "Litteris" },
    },
    { source: "Udito il grido, i soldati prendono le armi." },
  ] as Sentence[],
};
export const TO_LATIN_CORRECTION: CorrectionData = {
  written: [{ text: "Clamor auditus", mark: "error" }, ", milites arma capiunt."],
  correction: "Clamore audito, milites…",
  why: ["Nell’ablativo assoluto nome e participio vanno in ablativo: ", { text: "clamore audito", mark: "latin" }, "."],
};

export const END = {
  eyebrow: "Ablativo assoluto",
  sticker: "🏛️",
  closed: { title: "La bustina è tua!", text: "La lezione è nel tuo Quaderno." },
  open: { title: "Il tempio è tuo!", text: "La lezione è nel tuo Quaderno." },
  next: "La prof potrebbe passare a",
  topics: [
    { title: "Participio perfetto", text: "È metà della formula" },
    { title: "Funzioni del participio", text: "Dopo il participio perfetto" },
  ],
  tear: "Strappala",
  later: "La apro dopo",
  stick: "Attaccalo nel diario →",
  stickLater: "Lo attacco dopo",
};

export const BASICS = {
  eyebrow: "Una domanda veloce, poi il video",
  first: { title: "Chi ha chiamato?", sentence: "«Luca è stato chiamato dalla prof.»", wrong: "Luca", right: "La prof", unsure: "Non lo so" },
  retry: { title: "Chi ha scritto?", sentence: "«La lettera è stata scritta da Anna.»", wrong: "La lettera", right: "Anna" },
};

export const PASSIVE_BOARD = {
  active: { label: "Attivo", emoji: "🐕 → 👦", who: "Il cane", rest: " morde Luca" },
  passive: { label: "Passivo", emoji: "👦 ← 🐕", rest: "Luca è morso ", who: "dal cane" },
  note: "Chi morde è sempre il cane.",
};
export const GERUND_BOARD = {
  emoji: "🏃 💥",
  line: "Sono caduto",
  word: "correndo",
  note: "Che cosa stavo facendo? Correvo.",
  ends: "Finisce in",
  endings: "-ando   -endo",
  examples: "mangiando, leggendo, dormendo",
};
export const MODES_BOARD = {
  title: "Chi corre?",
  finite: { label: "Modi finiti: lo sai", rows: [["corro", "io"], ["corri", "tu"], ["corrono", "loro"]] },
  infinite: { label: "Modi indefiniti: non lo sai", rows: [["correre", "?"], ["correndo", "?"], ["corso", "?"]] },
};

export const LISTS = {
  title: "Le parole che ti servono",
  verbs: { tab: "Verbi · 4", more: "Mostra i paradigmi ▾", rows: [["do", "dare"], ["accipio", "ricevere"], ["audio", "udire"], ["expugno", "espugnare"]] as [string, string][] },
  nouns: { tab: "Nomi · 5", more: "Mostra genitivo e genere ▾", rows: [["signum", "segnale"], ["oppidum", "città"], ["clamor", "grido"], ["miles", "soldato"], ["litterae", "lettera"]] as [string, string][] },
  latin: "Latino",
  italian: "Italiano",
  cta: "Provo senza guardare →",
  test: { title: "Che cosa vuol dire?", check: "Controlla", cta: "Fatto, avanti →", back: "Riguardo la lista", shown: 1 },
};
