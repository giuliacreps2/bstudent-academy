import type { RichText } from "@/components/flow/Correction";

/* =====================================================================
   Dati di esempio del flusso Versione (mockup/versione, 27/12/2026), in un file solo.
   Testi parola per parola dai mockup. Il backend si collega dopo.
   ===================================================================== */

export const V = "/my/version";

/** Indirizzi delle schermate, nell'ordine dell'indice */
export const VERSION_ROUTES = {
  home: "/my/dashboard",
  goal: `${V}/obiettivo`,
  quiz: `${V}/quiz`,
  before: `${V}/prima`,
  video: `${V}/video`,
  context: `${V}/contesto`,
  rule: `${V}/regola`,
  translate: `${V}/traduce`,
  help: `${V}/aiuto`,
  hint: `${V}/indizio`,
  lastMinutes: `${V}/ultimi`,
  timeUp: `${V}/tempo`,
  cakes: `${V}/torte`,
  reread: `${V}/rilegge`,
  correction: `${V}/correzione`,
  done: `${V}/visti`,
  grade: `${V}/voto`,
  grid: `${V}/griglia`,
  next: `${V}/adesso`,
  study: "/my/study",
} as const;

export const VERSION = {
  /** «Versione · verifica giovedì» */
  eyebrow: "Versione · verifica giovedì",
  title: "Cesare contro gli Elvezi",
  source: "Cesare, La guerra gallica, libro I, 25",
  /** Etichetta sopra il testo latino */
  work: "Cesare, La guerra gallica",
};

/* ---------- 1 · Obiettivo ---------- */

export const GOAL = {
  title: "Che voto vuoi prendere?",
  grades: [3, 4, 5, 6, 7, 8, 9, 10],
  initial: 7,
  /** A chi dice 6 l'app alza l'asticella (flusso 7, A) */
  advice: ["Chi punta al 6 rischia il 5:", "meglio tra 6½ e 7."],
  cta: "Prepara la mia versione →",
  mode: "🧊 Nonchalant, con calma",
  change: "Cambia",
};

/* ---------- 1b · Quiz, solo la prima volta ---------- */

export const QUIZ = {
  step: "Domanda 1 di 3",
  question: "In verifica ti blocchi su cose che sapevi?",
  answers: [
    { emoji: "😶", text: "Sì, mi succede spesso" },
    { emoji: "🤏", text: "Qualche volta" },
    { emoji: "😎", text: "No, quasi mai" },
  ],
  note: ["Serve a scegliere come farti allenare.", "Puoi cambiare quando vuoi."],
};

/* ---------- 2 · Prima il metodo, 2b · il video ---------- */

export const METHOD_VIDEO = {
  eyebrow: "Prima di tradurre",
  emoji: "🔎",
  title: "Come si affronta",
  subtitle: "Cosa guardare e come dividere il tempo",
  meta: "Un video della prof · 2 min",
  skip: "L’ho già visto: salta",
  elapsed: "0:46",
  total: "2:00",
  progress: 38,
  transcript: [
    { text: "Prima di tradurre leggi tutto il testo, fino in fondo." },
    { text: "Poi cerca il verbo: ti dice chi fa l’azione.", current: true },
    { text: "Dai dieci minuti a ogni frase, non di più." },
  ],
};

/* ---------- 2c · Titolo e contesto ---------- */

export const CONTEXT = {
  eyebrow: "La tua versione",
  videoTitle: "Chi combatte contro chi",
  videoLength: "1 minuto",
  watch: "▶ Guarda",
  skip: "Salta",
};

/* ---------- 2d · La regola ---------- */

export const RULE = {
  eyebrow: "Prima di cominciare",
  session: "Adesso 3 frasi su 6 · 30 minuti",
  cta: "Via al timer →",
};

/* ---------- 3 · Traduce ---------- */

export interface Sentence {
  n: number;
  latin: string;
  /** Parole accese quando sceglie un aiuto, con l'indizio */
  words?: { word: string; lemma: string; remember: string }[];
  /** Quello che ha già scritto (dati di esempio) */
  draft: string;
  /** La traduzione finita, per «Rilegge» */
  final: string;
}

export const SENTENCES: Sentence[] = [
  {
    n: 1,
    latin:
      "Caesar primum suo, deinde omnium ex conspectu remotis equis, ut aequato omnium periculo spem fugae tolleret, cohortatus suos proelium commisit.",
    words: [
      { word: "remotis", lemma: "removeo", remember: "participio perfetto" },
      // TODO (Giulia): indizi di «cohortatus» e «commisit», non sono nei mockup
      { word: "cohortatus", lemma: "", remember: "" },
      { word: "commisit", lemma: "", remember: "" },
    ],
    draft: "Cesare, allontanati dalla vista prima il suo cavallo e poi ",
    final:
      "Cesare, allontanati dalla vista prima il suo cavallo e poi quelli di tutti, per togliere la speranza della fuga, esortò i suoi e attaccò battaglia.",
  },
  {
    n: 2,
    latin: "Milites loco superiore pilis missis facile hostium phalangem perfregerunt.",
    draft: "",
    final: "I soldati mandarono i giavellotti dall’alto e ruppero facilmente la falange dei nemici.",
  },
  {
    n: 3,
    latin: "Ea disiecta gladiis destrictis in eos impetum fecerunt.",
    draft: "Dispersa quella, con le spade sguainate",
    final: "Dispersa quella, con le spade sguainate fecero impeto contro di loro.",
  },
];

export const TRANSLATE = {
  /** 3 frasi, 10 minuti l'una */
  totalSeconds: 30 * 60,
  /** La barra diventa rossa negli ultimi 3 minuti (DECISIONI: da confermare) */
  redFromSeconds: 3 * 60,
  helps: 3,
  helpTip: { strong: "Tocca una parola accesa", rest: " nel testo: ti dico come cercarla sul vocabolario.", note: "I 3 aiuti sono uguali e valgono per tutta la versione." },
  hintReread: "Per rileggerlo tocca la lampadina spenta.",
  skip: "Mi blocco, la salto per ora",
  finish: "Ho finito →",
};

/** Lo stato di partenza di ogni schermata della traduzione */
export const TRANSLATE_STATES = {
  translate: { sentence: 0, seconds: 24 * 60 + 20, used: [] as number[], mode: "write" as const },
  help: { sentence: 0, seconds: 24 * 60 + 20, used: [] as number[], mode: "choose" as const },
  hint: { sentence: 0, seconds: 24 * 60 + 20, used: [0], mode: "hint" as const },
  lastMinutes: { sentence: 2, seconds: 2 * 60 + 40, used: [0], mode: "write" as const },
};

/* ---------- 3c · Tempo scaduto, 3d · le due torte ---------- */

export const TIME_UP = {
  extra: "+4",
  extraLabel: "minuti di recupero",
  title: "Tempo scaduto!",
  lead: "Ma non è finita: come a calcio, c’è il recupero. Chiudi la frase 3.",
  cake: { emoji: "🎂", title: "Meglio una torta brutta che una non finita.", text: "Pensa a quella di Hagrid per Harry Potter. Se non ti viene, scrivi a intuito.", link: "Guarda la differenza" },
  cta: "Via al recupero →",
  stop: "Mi fermo qui",
  /** Il recupero riparte dalla frase 3 con 4 minuti */
  extraSeconds: 4 * 60,
};

export const CAKES = {
  title: "Meglio brutta che a metà",
  good: { title: "Brutta, ma intera", text: "Hai scritto la frase a intuito. Qualche punto lo prendi." },
  bad: { title: "Bella, ma non finita", text: "Hai lasciato la frase vuota. Lì non prendi niente." },
  ok: "Ho capito",
};

/* ---------- 4 · Rilegge ---------- */

export const REREAD = {
  eyebrow: "Le prime 3 frasi",
  title: "Leggila ad alta voce",
  lead: "Spesso l’errore lo senti così, senza aiuti.",
  label: "La tua traduzione",
  question: "Qualcosa non ti torna?",
  tip: "Tocca la frase e sistemala. Parti dal verbo: chi fa l’azione?",
  cta: "Vedi la correzione →",
};

/* ---------- 5 · Correzione ---------- */

export interface VersionError {
  title: string;
  written: RichText;
  correction: string;
  why: RichText;
}

export const ERRORS: VersionError[] = [
  {
    title: "Partiamo dal più importante",
    written: [{ text: "I soldati mandarono i giavellotti", mark: "error" }, " dall’alto e ruppero facilmente la falange dei nemici."],
    correction: "Lanciati i giavellotti, i soldati…",
    why: [{ text: "Pilis missis", mark: "latin" }, " è un ablativo assoluto: prima lanciano, poi rompono la falange."],
  },
  // TODO (Giulia): errori 2 e 3 non sono nei mockup
];

export const CORRECTION = { total: 3, next: "Ho capito, il prossimo →" };

/* ---------- 5b · Per oggi ha finito ---------- */

export const DONE = {
  emoji: "👋",
  title: "Per oggi hai finito!",
  lead: ["3 frasi tradotte e corrette.", "Adesso riposati, fa parte dell’allenamento."],
  tomorrow: { emoji: "📅", title: "Domani le altre 3 frasi", text: "30 minuti, per continuare il ripasso" },
  cta: "Vai al voto!",
  continue: "Preferisco continuare adesso",
};

/* ---------- 6 · Il voto, 6a · la griglia, 6b · e adesso ---------- */

export const GRADE = {
  eyebrow: "Versione finita",
  label: "Il tuo voto",
  value: "6½",
  scale: "su 10",
  title: "Volevi 7: ci sei quasi",
  lead: "Ti manca mezzo punto.",
  cta: "Dove ho perso punti? →",
};

/** La griglia è un esempio: voci e punti li dà Giulia (DECISIONI, «Aperto») */
export const GRID = {
  eyebrow: "Il tuo voto: 6½",
  title: "Dove hai perso punti",
  label: "La griglia della tua scuola",
  rows: [
    { item: "Hai capito il testo?", score: "2½", max: "4", value: 2.5, of: 4, note: "Sì, ma manca un pezzo della prima frase." },
    { item: "Hai riconosciuto la grammatica?", score: "2½", max: "4", value: 2.5, of: 4, note: "👉 Parti da qui: due ablativi assoluti da rivedere." },
    { item: "È scritto in buon italiano?", score: "1½", max: "2", value: 1.5, of: 2, note: "Una sola espressione da sistemare." },
  ],
  total: "6½ su 10",
  cta: "Come arrivo a 7? →",
};

export const NEXT = {
  eyebrow: "Verso il 7",
  title: "Ti manca una cosa sola",
  study: { label: "📚 Da fare adesso", topic: "Ablativo assoluto", text: "Due errori su tre vengono da qui. Rivedilo prima della prossima versione.", cta: "Vai a Studia →" },
  quiz: { title: "Vuoi metterti alla prova?", text: "4 domande, solo se ti va.", cta: "Provo" },
  pack: { title: "1 versione su 3", text: "Fai le altre 2 prima della verifica e la bustina è tua.", next: "📅 La prossima è sabato", fill: 1 / 3 },
  home: "Torna alla Home",
};
