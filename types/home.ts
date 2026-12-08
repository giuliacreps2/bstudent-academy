// Dati della Home dello studente (wireframe Home tablet/desktop, 8/12/2026)

/** Stato della Home: decide quali card si vedono */
export type HomeState = "first" | "commitment" | "noCommitment";

export interface HomeLives {
  lives: number;
  baseLives: number;
  /** Quando torna la prossima vita (ISO), null se piene */
  rechargeAt: string | null;
}

/** Una task del piano: il tipo decide l'icona dell'etichetta */
export interface DayTask {
  kind: "mission" | "gym" | "notebook" | "due";
  /** Etichetta breve: «Missione», «Palestra», «Verifica» */
  label: string;
  /** Dettaglio: «tappe 1–3», «10 esercizi · 20 min» */
  detail: string;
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
  /** Giorno dell'impegno (verifica, versione) */
  isDue: boolean;
}

export interface HomeRhythm {
  /** Giorni di studio fatti questa settimana */
  done: number;
  /** Giorni di studio scelti dallo studente */
  target: number;
}

export interface HomeCommitment {
  /** «Per giovedì» */
  dueLabel: string;
  /** «verifica», «versione» */
  kind: string;
  subject: string;
  title: string;
  description: string;
  /** Azione di oggi: tutta la card porta qui */
  todayAction: { label: string; href: string };
}

export interface HomeChallenge {
  passedToday: number;
  target: number;
  completed: boolean;
}

export interface HomeMission {
  title: string;
  subjectName: string;
  href: string;
  /** Tappe fatte e totali, quando note */
  stepsDone: number | null;
  stepsTotal: number | null;
}

export interface HomeVideoLesson {
  id: string;
  title: string;
  subject: string;
  href: string;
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
  lives: HomeLives;
  xp: number;
  rhythm: HomeRhythm;
  /** Settimana corrente, da lunedì a domenica (Ritmo e «La tua settimana» sul telefono) */
  week: WeekDay[];
  /** Questa settimana e la prossima: «La tua organizzazione» su tablet e desktop */
  agenda: WeekDay[];
  commitment: HomeCommitment | null;
  challenge: HomeChallenge;
  mission: HomeMission | null;
  videoLessons: HomeVideoLesson[];
  character: HomeCharacter | null;
}
