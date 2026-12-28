// La nota di una verifica: una sola per verifica (28/12/2026)

/** Tag facoltativi: «Chiedi alla prof», «Da ripassare», «Da portare» */
export type ExamNoteTag = "ask_teacher" | "review" | "bring";

/** Quello che scrive lo studente */
export interface ExamNoteContent {
  /** Massimo EXAM_NOTE_MAX caratteri (lib/examNotes) */
  text: string;
  tags: ExamNoteTag[];
}

export interface ExamNote extends ExamNoteContent {
  id: string;
  examId: string;
  /** Data e ora ISO */
  createdAt: string;
  /** Data e ora ISO dell'ultima modifica */
  updatedAt: string;
  /** Parte da 1 e sale di uno a ogni salvataggio */
  version: number;
}

/** Una modifica: com'era la nota prima. Lo studente non vede l'elenco */
export interface ExamNoteChange {
  id: string;
  noteId: string;
  /** «edited»: ha scritto o cancellato; «completed»: ha segnato come fatte delle righe, che sono sparite */
  kind: "edited" | "completed";
  /** Le righe fatte. Vuoto se kind è «edited», o se la nota aveva solo tag */
  completedLines: string[];
  previousText: string;
  previousTags: ExamNoteTag[];
  /** Data e ora ISO */
  changedAt: string;
}
