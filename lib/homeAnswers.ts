/* =====================================================================
   Le risposte date nella Home: l'unico punto che le salva.
   TODO (backend): qui le chiamate vere. Per ora:
   - «Non oggi» e la chiusura della riga dell'email in un cookie, che la Home legge sul server: valgono fino a domani;
   - «Com'è andata?» in localStorage.
   ===================================================================== */

export type HomeClosable = "ask" | "email";

export const closedCookie = (what: HomeClosable) => `bs-home-${what}`;

/** Studente e giorno: sullo stesso computer non vale per un altro studente */
export const closedValue = (userId: number, today: string) => `${userId}.${today}`;

export function closeUntilTomorrow(what: HomeClosable, value: string) {
  document.cookie = `${closedCookie(what)}=${value}; path=/; max-age=172800; samesite=lax`;
}

export type ExamOutcome = "good" | "bad" | "absent" | "skipped";

export interface ExamOutcomeAnswer {
  examId: string;
  outcome: ExamOutcome;
  /** Da 1 a 10, a mezzi punti; null se non l'ha segnato */
  grade: number | null;
  /** Ci sarà un recupero? null se non gliel'abbiamo chiesto o non ha risposto */
  recovery: boolean | null;
}

export function saveExamOutcome(answer: ExamOutcomeAnswer) {
  try {
    localStorage.setItem(`bs-exam-outcome:${answer.examId}`, JSON.stringify(answer));
  } catch {
    // localStorage non disponibile: la risposta vale solo per questa pagina
  }
}
