import type { RichText } from "@/components/flow/Correction";
import { HOME_FILLING_PACK, HOME_ONE_PACK } from "@/lib/mvp/home";

/* =====================================================================
   Dati di esempio del flusso Versione (mockup/versione, 27/12/2026), in un file solo.
   Testi dai mockup, senza le durate dei video. Fuori, per ora: «Che voto vuoi prendere?» e il quiz di 3 domande.
   Il backend si collega dopo (docs/backend-versione.md).
   ===================================================================== */

const V = "/my/version";

/** Indirizzi delle schermate, in ordine */
export const FLOW_ROUTES = {
  home: "/my/dashboard",
  choice: V,
  rule: `${V}/regola`,
  translate: `${V}/traduce`,
  reread: `${V}/rilegge`,
  correction: `${V}/correzione`,
  done: `${V}/visti`,
  grade: `${V}/voto`,
  grid: `${V}/griglia`,
  next: `${V}/adesso`,
  study: "/my/study",
} as const;

/** La correzione con tutti gli errori già aperti: ci si torna dal voto */
export const CORRECTION_SEEN = `${FLOW_ROUTES.correction}?aperti=tutti`;

export const VERSION = {
  title: "Cesare contro gli Elvezi",
  /** Etichetta sopra il testo latino */
  work: "Cesare, La guerra gallica",
};

/* ---------- 2d · La regola ---------- */

export const RULE = {
  title: "Prima di cominciare",
  steps: [
    "Leggi tutto",
    "Traduci una frase alla volta",
    "Se la frase non torna, ricontrolla il significato del verbo",
    "Prendi il vocabolario",
  ],
  /** Uguale per tutti, da Versione e da Ripassa */
  session: "Tempo di concentrazione: 30 minuti",
  cta: "Via al timer",
};

/* ---------- 3 · Traduce ---------- */

export interface Hint {
  word: string;
  lemma: string;
  remember: string;
}

export interface Sentence {
  n: number;
  latin: string;
  /** Parole accese quando sceglie un aiuto, con l'indizio */
  words?: Hint[];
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
    latin:
      "Milites loco superiore pilis missis facile hostium phalangem perfregerunt.",
    draft: "",
    final:
      "I soldati mandarono i giavellotti dall’alto e ruppero facilmente la falange dei nemici.",
  },
  {
    n: 3,
    latin: "Ea disiecta gladiis destrictis in eos impetum fecerunt.",
    draft: "Dispersa quella, con le spade sguainate",
    final:
      "Dispersa quella, con le spade sguainate fecero impeto contro di loro.",
  },
];

/** Un consiglio: il tondo e il suo video in verticale */
export interface TipVideo {
  id: string;
  /** Sotto il tondo, corta */
  label: string;
  title: string;
  text: string;
  emoji: string;
  /** Fondo del tondo e, per ora, del video */
  color: string;
  seconds: number;
}

/** TODO (Giulia): consigli di esempio, da scegliere insieme ai video veri */
export const TIPS: TipVideo[] = [
  {
    id: "contenuto",
    label: "Contenuto",
    title: "Chi combatte contro chi",
    text: "Cesare, gli Elvezi e dove siamo",
    emoji: "🏛️",
    color: "#DCCDF2",
    seconds: 60,
  },
  {
    id: "come-si-affronta",
    label: "Metodo",
    title: "Come si affronta",
    text: "Cosa guardare e come dividere il tempo",
    emoji: "🔎",
    color: "#F0B4D0",
    seconds: 60,
  },
  {
    id: "vocabolario",
    label: "Vocabolario",
    title: "Come usare il vocabolario",
    text: "Quale significato scegliere",
    emoji: "📖",
    color: "#BFE6F7",
    seconds: 60,
  },
];

/** Il consiglio di «Rilegge» */
export const REREAD_TIP: TipVideo = {
  id: "rileggere",
  label: "Rileggere",
  title: "Come rileggere la traduzione",
  text: "Gli errori che si sentono ad alta voce",
  emoji: "🗣️",
  color: "#BDEBD3",
  seconds: 60,
};

/** TODO (backend): «Ultime modifiche salvate» è vera solo quando il testo si salva; oggi uscendo si perde */
export const PAUSE = {
  title: "Versione in pausa",
  saved: "Ultime modifiche salvate",
  cta: "Riprendi",
};

export const LEAVE = {
  title: "Vuoi davvero lasciare la versione?",
  stay: "Continuo la versione",
  go: "Esco",
};

export const TRANSLATE = {
  /** 3 frasi, 10 minuti l'una. TODO (backend): i minuti li decide il backend */
  totalSeconds: 30 * 60,
  helps: 3,
  helpTip: {
    strong: "Tocca una parola accesa",
    rest: " nel testo: ti dico come cercarla sul vocabolario.",
  },
  helpsOver:
    "Hai usato tutti e 3 gli aiuti. Tocca una parola con la 💡 per rileggerli.",
  pencilTip: "Tocca una parola: la sottolinei e ci scrivi sopra.",
  markerTip: "Tocca le parole da evidenziare.",
  eraserTip: "Tocca una parola per togliere i segni.",
  /** Note pronte della matita */
  notes: ["verbo", "sogg.", "compl."],
  finish: "Ho finito",
};

/** I secondi che restano all'arrivo. In sviluppo ?stato=scaduto mostra la fine del tempo */
export const TRANSLATE_STATES = { inizio: 24 * 60 + 20, scaduto: 4 };

/* ---------- 3b · L'avviso delle righe in bianco, con le due torte ---------- */

export const BLANK = {
  title: "Vuoi proprio lasciare in bianco quelle righe?",
  back: "Torno a scrivere",
  go: "Vado avanti lo stesso",
};

export const CAKES = {
  title: "Meglio una torta brutta che una a metà. Ce lo insegna Harry Potter!",
  good: {
    title: "Brutta, ma intera",
    text: "Hai scritto la frase a intuito. Qualche punto lo prendi.",
  },
  bad: {
    title: "Bella, ma non finita",
    text: "Hai lasciato la frase vuota. Lì non prendi niente.",
  },
};

/* ---------- 4 · Rilegge ---------- */

export const REREAD = {
  /** TODO (backend): i minuti li decide il backend */
  totalSeconds: 5 * 60,
  title: "Leggila ad alta voce",
  lead: "Spesso l’errore lo senti così, senza aiuti.",
  label: "La tua traduzione",
  question: "Qualcosa non ti torna?",
  tip: "Tocca la frase e sistemala. Parti dal verbo: chi fa l’azione?",
  back: "Rivedi il latino e i tuoi segni",
  cta: "Vedi la correzione",
  /** Sul telefono, accanto al tempo */
  ctaShort: "Correzione",
};

/* ---------- 5 · Correzione ---------- */

export interface VersionError {
  /** Il numero della frase */
  sentence: number;
  /** Le parole sbagliate, come le ha scritte nella frase */
  wrong: string;
  /** Senza: da scrivere */
  correction?: string;
  why?: RichText;
}

/** Dal più importante */
export const ERRORS: VersionError[] = [
  {
    sentence: 2,
    wrong: "I soldati mandarono i giavellotti",
    correction: "Lanciati i giavellotti, i soldati…",
    why: [
      { text: "Pilis missis", mark: "latin" },
      " è un ablativo assoluto: prima lanciano, poi rompono la falange.",
    ],
  },
  // TODO (Giulia): errori 2 e 3 da scrivere; anche le parole segnate sono solo un esempio
  { sentence: 1, wrong: "per togliere la speranza della fuga" },
  { sentence: 3, wrong: "Dispersa quella" },
];

export const CORRECTION = {
  title: "Partiamo dal più importante",
  lead: "Apri tutti i pallini rossi, poi vai al voto.",
  cta: "Vai al voto",
  missing: "Correzione da scrivere",
  missingWhy: "da scrivere",
};

/* ---------- 5b · Per oggi ha finito ---------- */

export const DONE = {
  emoji: "👋",
  title: "Per oggi hai finito!",
  lead: [
    "3 frasi tradotte e corrette.",
    "Adesso riposati, fa parte dell’allenamento.",
  ],
  tomorrow: {
    emoji: "📅",
    title: "Domani le altre 3 frasi",
    text: "30 minuti, per continuare il ripasso",
  },
  cta: "Vai al voto!",
  continue: "Preferisco continuare adesso",
};

/* ---------- 6 · Il voto, 6a · la griglia, 6b · e adesso ---------- */

export const GRADE = {
  label: "Il tuo voto",
  value: "6½",
  scale: "su 10",
  home: "Portami in Home",
  cta: "Dove ho perso punti?",
  /** Solo nel flusso di Ripassa, da fare: qui non si vede */
  goal: { title: "Volevi 7: ci sei quasi", lead: "Ti manca mezzo punto." },
};

/** Dove si ritrova la versione finita: la voce «Appunti» dello Zaino */
export const NOTES = {
  href: "/my/notebook",
  label: "Appunti",
  /** Sul post-it del voto */
  found: "Trovi il voto e le correzioni in Appunti",
};

/** La griglia è un esempio: voci e punti li dà Giulia (DECISIONI, «Aperto») */
export const GRID = {
  title: "Dove hai perso punti",
  label: "La griglia della tua scuola",
  rows: [
    {
      item: "Hai capito il testo?",
      score: "2½",
      max: "4",
      value: 2.5,
      of: 4,
      note: "Sì, ma manca un pezzo della prima frase.",
    },
    {
      item: "Hai riconosciuto la grammatica?",
      score: "2½",
      max: "4",
      value: 2.5,
      of: 4,
      note: "👉 Parti da qui: due ablativi assoluti da rivedere.",
    },
    {
      item: "È scritto in buon italiano?",
      score: "1½",
      max: "2",
      value: 1.5,
      of: 2,
      note: "Una sola espressione da sistemare.",
    },
  ],
  total: "6½ su 10",
  cta: "Come posso migliorare il mio voto?",
  /** Solo nel flusso di Ripassa, da fare: il numero è l'obiettivo dello studente */
  goalCta: "Come arrivo a 7?",
};

export const NEXT = {
  title: "Cosa ripassare adesso",
  label: "📚 Da fare adesso",
  maxTopics: 5,
  /** Gli argomenti sbagliati in questa versione, da quello con più errori. slug: la pagina in Studia (lib/study) */
  topics: [
    { slug: "ablativo-assoluto", title: "Ablativo assoluto", errors: 2 },
    { slug: "proposizioni-finali", title: "Proposizioni finali", errors: 1 },
  ],
  cta: "Vai a Studia",
  again: "Fai un'altra versione",
  /** La bustina dopo questa versione: la prima di 3 */
  pack: { ...HOME_FILLING_PACK, id: "dopo-versione", done: 1 },
  /** Dopo la terza: è vinta e si apre (?bustina=vinta) */
  packWon: { ...HOME_ONE_PACK, id: "vinta", done: 0 },
  /** Solo nel flusso di Ripassa, da fare: c'è un obiettivo e una verifica */
  goal: {
    eyebrow: "Verso il 7",
    title: "Ti manca una cosa sola",
    pack: "Fai le altre 2 prima della verifica e la bustina è tua.",
    next: "📅 La prossima è sabato",
  },
};
