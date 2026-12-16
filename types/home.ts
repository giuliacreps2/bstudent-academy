// Dati della Home dello studente (Home rivista: Home01 primo accesso, Home02 chi torna; 8/12/2026)

/** Stato della Home: primo accesso (le 2 porte) o chi torna (almeno un'attività) */
export type HomeState = "first" | "returning";

/** Una task del piano: il tipo decide l'icona dell'etichetta */
export interface DayTask {
  kind: "review" | "study" | "gym" | "due";
  /** Etichetta breve: «Ripasso», «Studia», «Palestra», «Compito» */
  label: string;
  /** Dettaglio breve su una riga: «sessione 1», «Latino» */
  detail: string;
  /** Materia, per il colore del segno nel calendario: «Latino» */
  subject?: string;
  /** Argomento: «Ablativo assoluto» */
  topic?: string;
}

/** Un giorno della settimana corrente, da lunedì a domenica */
export interface WeekDay {
  /** yyyy-mm-dd */
  date: string;
  /** «Lunedì» … «Domenica» */
  name: string;
  /** «Lun» … «Dom» */
  short: string;
  isToday: boolean;
  isPast: boolean;
  /** Ha studiato quel giorno (conta per il Ritmo) */
  studied: boolean;
  /** Task del piano per quel giorno, se c'è */
  task: DayTask | null;
  /** Giorno del compito in classe o dell'interrogazione */
  isDue: boolean;
  /** Note (promemoria) dello studente per quel giorno */
  notes: number;
}

export interface HomeRhythm {
  /** Giorni di studio fatti questa settimana */
  done: number;
  /** Giorni di studio scelti dallo studente */
  target: number;
}

/** «Per la scuola»: il compito in classe o l'interrogazione più vicini, con la sessione di oggi */
export interface HomeReview {
  /** «Domani», «Giovedì» */
  dueLabel: string;
  /** «compito in classe», «interrogazione» */
  kind: string;
  subject: string;
  /** L'argomento: «Ablativo assoluto» */
  topic: string;
  todaySession: {
    /** «sessione 2» */
    label: string;
    /** «righe 7–12 della versione di Cesare · circa 1 ora» */
    detail: string;
    href: string;
  };
  /** Riepilogo del Ripasso: «I prossimi giorni» */
  planHref: string;
}

/** Studia: l'argomento in corso, che si studia in 4 pezzi */
export interface HomeStudyResume {
  topic: string;
  /** Materia dell'argomento: dà il colore alla barra */
  subject: string;
  /** Da 1 a 4 */
  pieceIndex: number;
  pieceTitle: string;
  href: string;
}

/** Esercizio del giorno, sull'argomento in cui molti cadono */
export interface HomeDailyExercise {
  topic: string;
  href: string;
}

/** Una delle 4 skill della materia */
export interface HomeSkill {
  name: string;
  /** Emoji della skill nel diario: «✍️» */
  emoji: string;
  level: number;
  pointsInLevel: number;
  pointsToNext: number;
}

/** Livello nella materia: «Latino · livello 3», «35 punti al livello 4» */
export interface HomeSubjectLevel {
  subject: string;
  level: number;
  pointsToNext: number;
}

export interface HomeVideoLesson {
  id: string;
  title: string;
  /** null per i video generali, come «Come funziona BStudent» */
  subject: string | null;
  /** Riapre il pezzo da cui viene il video */
  href: string;
  /** Fotogramma del video */
  thumbnailUrl: string | null;
  durationLabel: string;
}

export interface HomeCharacter {
  name: string;
  stageName: string | null;
  imageUrl: string | null;
}

export interface HomeData {
  state: HomeState;
  firstName: string;
  emailVerified: boolean;
  xp: number;
  rhythm: HomeRhythm;
  /** Settimana corrente, da lunedì a domenica (Ritmo e «La tua settimana» sul telefono) */
  week: WeekDay[];
  /** Questa settimana e la prossima: «La tua organizzazione» su tablet e desktop */
  agenda: WeekDay[];
  review: HomeReview | null;
  studyResume: HomeStudyResume | null;
  dailyExercise: HomeDailyExercise | null;
  subjectLevel: HomeSubjectLevel;
  skills: HomeSkill[];
  videoLessons: HomeVideoLesson[];
  character: HomeCharacter | null;
  /** «La tua nota»: il promemoria dello studente in Home */
  note: string | null;
}

/* ---------- Zaino della Home (tavola 08): il quaderno degli appunti ---------- */

/** Un appunto sulle righe; ask = «Da chiedere» (evidenziatore giallo) */
export interface BackpackNote {
  text: string;
  ask?: boolean;
}

/** Una lezione vista, con i suoi appunti */
export interface BackpackLesson {
  id: number;
  title: string;
  /** Già formattata, es. «12 dic» */
  date: string;
  thumbnailUrl: string | null;
  href: string;
  notes: BackpackNote[];
}

/** Una scheda del quaderno: una materia */
export interface BackpackSubject {
  /** Nome della materia, es. «Latino»: dà il colore della scheda e dell'evidenziatore */
  subject: string;
  lessons: BackpackLesson[];
}
