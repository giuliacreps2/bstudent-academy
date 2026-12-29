// Dati della Home dello studente (Home rivista: Home01 primo accesso, Home02 chi torna; 8/12/2026)
import type { HomePacks } from "@/lib/mvp/home";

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

/** Un ripasso del piano */
export interface HomeSession {
  /** yyyy-mm-dd */
  date: string;
  /** «ripasso n di total» */
  n: number;
  total: number;
  /** Cosa si fa; fra quadre la parte evidenziata: «Oggi traduci le [righe 7–12] della versione di Cesare.» */
  what: string;
  /** «circa 1 ora» */
  duration: string;
}

export interface HomeExam {
  /** Diverso per ogni studente: la nota (lib/examNotes) si lega a questo */
  id: string;
  kind: "verifica" | "interrogazione";
  subject: string;
  /** L'argomento: «Ablativo assoluto» */
  topic: string;
  /** yyyy-mm-dd; null se non sa ancora quando */
  dueDate: string | null;
  sessions: HomeSession[];
}

/** I fatti da cui si decide cosa mostrare (lib/homeTop) */
export interface HomeFacts {
  /** Verifiche e interrogazioni; quelle passate solo finché non ha detto com'è andata */
  exams: HomeExam[];
  firstAccess: boolean;
  /** null: si guarda che giorno è */
  sunday: boolean | null;
  school: "classico" | "altra";
  daysWithoutTranslating: number;
  /** topic con l'articolo: «l'ablativo assoluto» */
  advice: { from: "lastTopic" | "lastError"; topic: string; href: string };
  /** Giorno in cui l'abbonamento scade e non si rinnova, yyyy-mm-dd */
  subscriptionEnds: string | null;
  /** null: vale quello dell'utente */
  emailVerified: boolean | null;
  /** Saltati nella registrazione */
  missing: ("school" | "avatar" | "cover")[];
  /** Episodi di Serie appena usciti, dal più recente */
  newEpisodes: number[];
  trialActive: boolean;
  /** Nei 7 giorni di prova gratuita, non ancora abbonato */
  freeTrial: boolean;
  packs: HomePacks;
}

/** Cosa sta in alto: una cosa sola (pickTop) */
export type HomeTop =
  | { kind: "outcome"; exam: HomeExam & { dueDate: string } }
  | { kind: "today"; exam: HomeExam & { dueDate: string }; session: HomeSession }
  /** next: null se i ripassi sono finiti; tomorrow: la prova è domani */
  | { kind: "rest"; exam: HomeExam & { dueDate: string }; next: HomeSession | null; tomorrow: boolean }
  | { kind: "undated"; exam: HomeExam }
  | { kind: "first" }
  | { kind: "ask"; sunday: boolean }
  /** Ha già risposto «Non oggi»: in alto resta il consiglio */
  | { kind: "none" };

/** Una notifica della campanella: cose che possono aspettare */
export interface HomeNotice {
  /** «email» ha i suoi bottoni (EmailReminder); niente punti, separano gli id nel cookie */
  id: string;
  text: string;
  cta: string;
  /** Vuoto: solo da leggere */
  href: string;
}

export interface HomeNotices {
  /** Dalla più importante, al massimo NOTICES_MAX (lib/homeTop) */
  list: HomeNotice[];
  readIds: string[];
  /** Per chi ricordare quelle lette; null nell'anteprima */
  userId: number | null;
}

/** Studia: l'argomento in corso, che si studia a pezzi */
export interface HomeStudyResume {
  topic: string;
  /** Materia dell'argomento: dà il colore alla barra */
  subject: string;
  /** Il pezzo a cui è arrivato, da 1 */
  pieceIndex: number;
  totalPieces: number;
  pieceTitle: string;
  href: string;
}

/** Esercizio del giorno, sull'argomento in cui molti cadono */
export interface HomeDailyExercise {
  topic: string;
  href: string;
}

/** Serie: la stagione in corso, a episodi */
export interface HomeSeries {
  /** Titolo della stagione: «Battaglie» */
  title: string;
  /** Il prossimo episodio da vedere, da 1 */
  episode: number;
  totalEpisodes: number;
  /** Una riga che fa venire voglia di continuare */
  teaser: string;
  /** Quanto dura il prossimo episodio */
  minutes: number;
  href: string;
}

/** Una proposta, nella card del consiglio (TipCard): apre proprio quella lezione o quell'episodio */
export interface HomeTip {
  /** «Il participio perfetto», «Battaglie, episodio 3» */
  title: string;
  /** Il perché, in una riga: «È l'ultimo argomento fatto in classe.» */
  reason: string;
  /** Copertina provvisoria, finché non arriva quella del video */
  cover: "lesson" | "series";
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
  /** Bustine e sticker */
  packs: HomePacks;
  /** Primo accesso: niente avanzamenti */
  first: boolean;
  /** La cosa che sta in alto */
  top: HomeTop;
  /** Quando scade l'abbonamento, yyyy-mm-dd; null se non è ancora ora di dirlo */
  subscriptionEnds: string | null;
  /** Le proposte di quando oggi è a posto; vuoto se ha detto «No, riposo» */
  ideas: HomeTip[];
  /** L'episodio a cui è arrivato */
  episode: HomeTip;
  notices: HomeNotices;
  /** false: il genitore non ha ancora attivato la prova, sono aperti solo i primi episodi di Serie */
  trialActive: boolean;
  /** Sulla versione consigliata si spiegano le bustine (showsPackIntro) */
  packIntro: boolean;
  /** yyyy-mm-dd */
  today: string;
  /** Valore da ricordare quando chiude qualcosa fino a domani (lib/homeAnswers); null nell'anteprima */
  closeValue: string | null;
  firstName: string;
  xp: number;
  rhythm: HomeRhythm;
  /** Settimana corrente, da lunedì a domenica (Ritmo e «La tua settimana» sul telefono) */
  week: WeekDay[];
  /** Questa settimana e la prossima: «La tua organizzazione» su tablet e desktop */
  agenda: WeekDay[];
  studyResume: HomeStudyResume | null;
  /** null finché non ha visto il primo episodio */
  series: HomeSeries | null;
  /** Il consiglio del giorno; dove metterlo lo decide HomeTop */
  tip: HomeTip;
  subjectLevel: HomeSubjectLevel;
  skills: HomeSkill[];
  videoLessons: HomeVideoLesson[];
  character: HomeCharacter | null;
}

