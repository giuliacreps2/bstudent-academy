/* =====================================================================
   Le risposte date nella Home: l'unico punto che le salva.
   TODO (backend): qui le chiamate vere. Per ora:
   - «Non oggi», «No, riposo» e la chiusura dell'avviso dell'email in un cookie, che la Home legge sul server: valgono fino a domani;
   - le notifiche lette in un cookie;
   - «Ho capito, non mostrarmelo più» delle bustine (Versione) in un cookie;
   - «Com'è andata?» in localStorage.
   ===================================================================== */

export type HomeClosable = "ask" | "rest" | "email";

export const closedCookie = (what: HomeClosable) => `bs-home-${what}`;

/** Studente e giorno: sullo stesso computer non vale per un altro studente */
export const closedValue = (userId: number, today: string) => `${userId}.${today}`;

export function closeUntilTomorrow(what: HomeClosable, value: string) {
  document.cookie = `${closedCookie(what)}=${value}; path=/; max-age=172800; samesite=lax`;
}

export const READ_COOKIE = "bs-home-read";

/** Le notifiche lette da questo studente. Ne bastano poche: quelle vecchie non si vedono più */
export function saveNoticesRead(userId: number, ids: string[]) {
  document.cookie = `${READ_COOKIE}=${[userId, ...ids.slice(-40)].join(".")}; path=/; max-age=31536000; samesite=lax`;
}

const PACK_INTRO_COOKIE = "bs-pack-intro-off";

/** «Ho capito, non mostrarmelo più»: la finestra che spiega le bustine non torna */
export function hidePackIntro(userId: number) {
  document.cookie = `${PACK_INTRO_COOKIE}=${userId}; path=/; max-age=31536000; samesite=lax`;
}

export const isPackIntroHidden = (userId: number) => document.cookie.split("; ").includes(`${PACK_INTRO_COOKIE}=${userId}`);

export type ExamOutcome = "good" | "bad" | "absent" | "skipped";

export interface ExamOutcomeAnswer {
  examId: string;
  outcome: ExamOutcome;
  /** Da 1 a 10, a mezzi punti; null se non l'ha segnato */
  grade: number | null;
  /** Ha in programma un recupero o un'altra prova? null se non ha risposto */
  upcoming: boolean | null;
  /** Vuole le notifiche per tenersi in allenamento? null se non ha risposto. TODO (backend): attivarle davvero */
  notifications: boolean | null;
}

export function saveExamOutcome(answer: ExamOutcomeAnswer) {
  try {
    localStorage.setItem(`bs-exam-outcome:${answer.examId}`, JSON.stringify(answer));
  } catch {
    // localStorage non disponibile: la risposta vale solo per questa pagina
  }
}
