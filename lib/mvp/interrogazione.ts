import type { RichText } from "@/components/flow/Correction";

/* =====================================================================
   Interrogazione (flusso 10, mockup/interrogazione): dati di esempio, tutti qui.
   Testi copiati dai mockup del 27/12/2026. Nella beta solo la versione per casa.
   Le domande le scrive Giulia, l'AI non le inventa (flusso 10, riga F).
   ===================================================================== */

const I = "/my/interrogation";
export const ORAL_ROUTES = {
  method: `${I}/metodo`,
  surprise: `${I}/sorpresa`,
  photo: `${I}/foto`,
  text: `${I}/testo`,
  correction: `${I}/correzione`,
  question: `${I}/costrutti`,
  explain: `${I}/spiega`,
  solution: `${I}/soluzione`,
  memory: `${I}/memoria`,
  aloud: `${I}/a-voce`,
  who: `${I}/chi`,
  ready: `${I}/pronto`,
  ask: `${I}/domanda`,
  silence: `${I}/silenzio`,
  harder: `${I}/difficile`,
  report: `${I}/resoconto`,
  grade: `${I}/voto`,
  notice: `${I}/avviso`,
  tips: `${I}/consigli`,
  compare: `${I}/confronto`,
  home: "/my/dashboard",
  study: "/my/study",
  // TODO (DOMANDE.md): Diario 5 «Bustina» è nel branch del Diario
  diary: "/my/diary",
} as const;

export const METHOD = {
  eyebrow: "Interrogazione · domani",
  title: "Come interroga a scuola?",
  options: [
    { emoji: "🏠", title: "Sulla versione per casa", text: "Ti fa leggere, tradurre e ti chiede i costrutti.", to: "photo" as const },
    { emoji: "🎲", title: "Su un testo a sorpresa", text: "Lo sceglie sul momento, non l’hai mai visto.", to: "surprise" as const },
  ],
  unsure: "Non lo so ancora",
};

export const SURPRISE = {
  eyebrow: "Testo a sorpresa",
  emoji: "🎲",
  title: "Per questa ti prepari in Studia",
  text: "Ripassi le regole, poi traduci frasi che non hai mai visto. Come farà il giorno dell’interrogazione.",
  cta: "Vai a Studia →",
  back: "Torno indietro",
};

export const LATIN = "His rebus cognitis, Caesar legiones in hiberna duxit. Obsidibus acceptis, pacem cum finitimis fecit.";

export const PHOTO = {
  eyebrow: "Versione per casa",
  title: "Fotografa la versione",
  lead: "Inquadra solo il latino, con il libro ben aperto.",
  page: "Versione 84",
  cta: "📷 Scatta",
  pick: "Scelgo una foto che ho già",
};

export const TEXT = {
  eyebrow: "Versione per casa",
  title: "Il testo è giusto?",
  lead: "Confrontalo con il libro. Tocca una parola per correggerla.",
  before: "His rebus cognitis, Caesar legiones in ",
  misread: "hibema",
  after: " duxit. Obsidibus acceptis, pacem cum finitimis fecit.",
  note: "Nella foto questa parola non si legge bene.",
  label: "Parola corretta",
  fixed: "hiberna",
  cta: "È giusto, traduco →",
  retake: "Rifaccio la foto",
};

export const CORRECTION = {
  step: "Errore 1 di 1",
  label: "La tua frase, corretta",
  sentence: [
    "Cesare condusse le legioni ",
    { text: "in inverno", mark: "strike" },
    " ",
    { text: "negli accampamenti invernali", mark: "red" },
    ".",
  ] as RichText,
  why: "Perché",
  whyText: [{ text: "Hiberna", mark: "bold" }, " è un luogo, non la stagione: è dove l’esercito passa l’inverno."] as RichText,
  cta: "Ho capito →",
  ai: "🧪 Corregge l’AI: può commettere errori.",
  report: "Segnala",
};

/** Le domande sul testo, nell'ordine del testo: una sblocca l'altra */
export const TEXT_QUESTIONS = {
  total: 5,
  current: 2,
  label: "Domanda 2 di 5",
  question: "Che forma è «cognitis»?",
  where: "Dove si trova nel testo",
  excerpt: { before: "His rebus ", word: "cognitis", after: ", Caesar legiones in hiberna duxit." },
  cta: "Vedi la soluzione →",
  solution: { label: "La soluzione", points: ["È un participio perfetto, da «cognosco».", "È ablativo plurale, come «rebus»."] },
  unlock: "Ho capito, sblocca la domanda 3 →",
  again: "La ripeto",
};

export const MEMORY = {
  eyebrow: "Facoltativo",
  title: "Vuoi provare a tradurre a memoria?",
  yes: "Sì, provo a voce →",
  later: "Torno dopo, la studio con calma",
  no: "No, vado dalla prof",
};

export const ALOUD = {
  eyebrow: "Facoltativo",
  title: "Traducila a voce",
  check: "Controlla la traduzione",
  translation: "Conosciute queste cose, Cesare condusse le legioni negli accampamenti invernali. Ricevuti gli ostaggi, fece la pace con i vicini.",
  cta: "Vai dalla prof →",
  later: "Torno dopo, la studio con calma",
};

export const WHO = { eyebrow: "Una volta sola", title: "Chi ti interroga a scuola?", options: ["Una prof", "Un prof"], note: "Lo cambi quando vuoi in Impostazioni." };

export const READY = {
  eyebrow: "8 domande in ordine sparso",
  title: "Te la senti di farti interrogare?",
  text: ["Hai ", "6 secondi per iniziare a rispondere", ". Appena parli, il tempo si ferma."],
  cta: "Sì, iniziamo →",
  back: "Ripasso ancora un po’",
};

/** L'interrogazione: 8 domande a caso, 6 secondi per iniziare */
export const ASK = {
  total: 8,
  seconds: 6,
  think: "Pensaci",
  words: ["Respira", "Scegli una parola", "Parti da quella"],
  answered: "Ho risposto →",
  dontKnow: "Questa non la so",
  silencePrompt: "Allora? Ti ascolto.",
  calm: { title: "Mantieni la calma", text: "Fai un respiro. Poi inizia anche solo con una parola." },
  questions: {
    ask: { n: 3, text: "Perché «his rebus cognitis» è in ablativo?" },
    harder: { n: 4, text: "Allora dimmi il paradigma di «cognitis»." },
  },
};

export const REPORT = {
  eyebrow: "Interrogazione finita",
  title: "Cosa sapevi e cosa no",
  known: { label: "Domande che sapevi", value: "6 su 8" },
  topics: [
    { title: "Ablativo assoluto", score: 3, of: 3, note: "Le sapevi tutte." },
    { title: "Participio perfetto", score: 2, of: 3, note: "Non sapevi da quale verbo viene «acceptis»." },
    { title: "Paradigmi dei verbi", score: 1, of: 2, note: "👉 Parti da qui: il paradigma di «cognosco»." },
  ],
  time: { title: "Risposte iniziate in tempo", score: 7, of: 8, note: "Di solito inizi a parlare dopo 4 secondi. Nel voto conta anche questo." },
  cta: "Avanti →",
};

export const GRADE = { eyebrow: "Interrogazione finita", title: "Che voto ti daresti?", min: 3, max: 10, initial: 6, cta: (n: number) => `Mi do ${n} →` };

export const NOTICE = {
  eyebrow: (n: number) => `Ti sei dato ${n}`,
  emoji: "🔔",
  title: "Domani vediamo se avevi ragione",
  text: "Dopo l’interrogazione ti arriva un avviso. Scrivi il voto della tua prof e lo confronti con il tuo.",
  yes: "Ok, avvisami",
  no: "No, niente avviso",
};

export const TIPS = {
  eyebrow: "Prima di domani",
  title: "I consigli per te",
  tips: ["Se ti blocchi, ripeti la domanda: prendi tempo.", "Inizia da quello che sai, anche se è poco."],
  video: { title: "Cosa dire quando ti blocchi", meta: "1 minuto" },
  topicsLabel: "Argomenti da rivedere",
  topics: ["Paradigmi dei verbi", "Participio perfetto"],
  study: "Studia",
  cta: "Ho finito, prendo la bustina →",
};

export const COMPARE = {
  eyebrow: "Com’è andata",
  mine: { label: "Avevi previsto", value: "6" },
  prof: { label: "Voto della prof", value: "7" },
  title: "È andata meglio di quanto pensavi",
  text: "Un punto in più di quello che ti aspettavi.",
  cta: "Torna alla Home",
};
