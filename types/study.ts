/* =====================================================================
   Studia: un argomento studiato a pezzi (wireframe Studia01–Studia08,
   specifica BStudent/studia/README.Studia.md). Per ora solo dati finti
   in lib/study.ts.

   Nei testi vale un mini formato: **grassetto**, *corsivo*, __sottolineato__
   (la parte latina da notare). Lo legge components/study/RichText.tsx.
   ===================================================================== */

export type StudyGroup = "sintassi" | "morfologia";

/** Un argomento nell'elenco di Studia01 */
export interface StudyTopicSummary {
  slug: string;
  title: string;
  group: StudyGroup;
}

/** Collegamento a un altro argomento (Studia02, Studia08) */
export interface StudyTopicLink {
  slug: string;
  title: string;
  /** Riga sotto il nome, es. «Se non ti è chiaro, parti da qui.» */
  note?: string;
}

/** Frase latina con la traduzione */
export interface LatinExample {
  latin: string;
  italian: string;
}

/** Ridillo con parole tue (README §3, wireframe Studia04 e Studia06) */
export interface Ridillo {
  /** Es. «Prima dillo a voce alta, poi scrivilo qui.» */
  intro: string;
  /** «Hai usato queste parole?» (Studia04) */
  keywords?: string[];
  /** Risposta modello di Giulia: c'è il bottone «Confronta con la risposta modello» (Studia06) */
  model?: string;
}

/** Caso delle Particolarità (Studia06) */
export interface SpecialCase {
  title: string;
  text: string;
  example: LatinExample;
}

export interface StudyVideo {
  /** Es. «Video di Giulia · 2 min» */
  label: string;
  /** TODO: indirizzo del video quando c'è; senza si vede il riquadro con il play */
  src: string | null;
}

/** Uno dei 4 pezzi */
export interface StudyPiece {
  n: 1 | 2 | 3 | 4;
  title: string;
  /** Sottotitolo (Particolarità) */
  subtitle?: string;
  /** Senza video il testo prende tutto lo spazio (README §2) */
  video?: StudyVideo;
  text?: string;
  example?: LatinExample;
  realLife?: string;
  cases?: SpecialCase[];
  ridillo: Ridillo;
  /** Testo del bottone in fondo al ridillo */
  nextLabel: string;
}

export type StudyExerciseKind = "multiple_choice" | "fill_in" | "sentence_translation";

/** Esercizio dopo i pezzi 1–3 (Studia05). Correzione finta, solo nel browser. */
export interface StudyExercise {
  n: number;
  kind: StudyExerciseKind;
  /** «Scelta multipla», «Completa la frase», «Traduci la frase» */
  kindLabel: string;
  prompt?: string;
  latin?: string;
  options?: { id: number; text: string }[];
  correctOptionId?: number;
  /** Risposte accettate (testo libero): basta che la risposta contenga una di queste */
  accepted?: string[];
  /** Risposte quasi giuste con il loro feedback */
  nearMiss?: { contains: string[]; title: string; feedback: string }[];
  /** Feedback per una risposta sbagliata */
  wrongFeedback: string;
  /** Feedback per una risposta giusta */
  rightFeedback: string;
  /** Il pezzo da rileggere */
  piece: 1 | 2 | 3;
}

/** Contesto prima della versione (Ripasso04) */
export interface VersionContext {
  /** Testo del riquadro se il video non c'è */
  scene: string;
  sceneCaption: string;
  intro: string;
  sideA: string;
  sideB: string;
  properNames: string[];
  vocabulary: string;
}

/** Riga della versione (Ripasso05) */
export interface VersionRow {
  n: number;
  latin: string;
  reference: string;
  accepted: string[];
  /** Aiuto che compare in blu sulla riga vuota (kit Journal, tavola 04). TODO (Giulia): testi veri */
  help?: string;
  /** Errore tipico con il termine tecnico: apre il giro sull'errore */
  typicalError?: { contains: string[]; explanation: string; term: string };
}

export interface StudyVersion {
  title: string;
  /** Es. «Cesare, righe 1–6» (Studia08) */
  shortTitle: string;
  context: VersionContext;
  rows: VersionRow[];
}

/** Domande a catena (Studia07) */
export interface ChainQuestion {
  question: string;
  options: { text: string; correct: boolean; feedback?: string }[];
}

export interface StudyChain {
  sentence: string;
  why: string;
  questions: ChainQuestion[];
}

/** Argomento completo */
export interface StudyTopic extends StudyTopicSummary {
  subtitle: string;
  before: StudyTopicLink[];
  after: StudyTopicLink[];
  bookHint: string;
  hardWords: { term: string; definition: string }[];
  pieces: StudyPiece[];
  exercises: StudyExercise[];
  version: StudyVersion;
  chain: StudyChain;
  next: StudyTopicLink;
  strengthened: { skill: string; points: number }[];
}

/** I passi di un argomento, nell'ordine di «Come lo studiamo» (Studia02) */
export type StudyStepKey =
  | "prima"
  | "pezzo-1"
  | "pezzo-2"
  | "pezzo-3"
  | "esercizi"
  | "pezzo-4"
  | "versione"
  | "domande";
