import { cache } from "react";
import { serverApi } from "@/lib/api-server";
import { HOME_LINKS } from "@/lib/home-links";
import type { LoggedUser } from "@/types/auth";
import type { CurrentMission } from "@/types/courses";
import type { StudyTime } from "@/types/progress";
import type {
  DayTask,
  HomeCharacter,
  HomeData,
  HomeReview,
  HomeRhythm,
  HomeSeries,
  HomeSkill,
  HomeState,
  HomeStudyResume,
  HomeSubjectLevel,
  HomeTip,
  HomeVideoLesson,
  WeekDay,
} from "@/types/home";
import { DAY_NAMES, DAY_SHORT, addDays, todayIso, weekdayIndex } from "@/lib/dates";

/* =====================================================================
   Dati della Home dello studente (Home rivista: Home01 e Home02).
   Reali: XP (/student/game/top-bar), giorni di studio della settimana
   (/student/progress/study-time), personaggio (/student/game/character).
   Finti, con TODO, perché il backend non li ha ancora: compito in classe e
   sessioni del Ripasso, argomento di Studia a pezzi, Serie, consiglio di oggi,
   livello e skill della materia, giorni di studio scelti (obiettivo del Ritmo),
   video delle lezioni. La mappa del backend è nel doc della tassonomia.
   ===================================================================== */

interface TopBar {
  xp: number | string;
}

interface CharacterPage {
  character: { name: string; stageName: string | null; imageReference: string | null } | null;
}

/** Giorni della «tua organizzazione» su tablet e desktop: questa settimana e la prossima */
const AGENDA_DAYS = 14;

// TODO: obiettivo del Ritmo scelto dallo studente (blueprint Percorsi e impegni §11), oggi fisso
const RHYTHM_TARGET = 3;

/** Stato di anteprima scelto con ?stato= (solo in sviluppo): primo accesso, verifica in arrivo, nessuna verifica */
export type HomePreview = "primo" | "torna" | "libero" | null;

export function parseHomePreview(value: unknown): HomePreview {
  if (process.env.NODE_ENV === "production") return null;
  return value === "primo" || value === "torna" || value === "libero" ? value : null;
}

/**
 * TODO: compito in classe e sessioni del Ripasso dal backend.
 * Per ora come nel wireframe Home02: compito domani sull'ablativo assoluto, sessione 1 ieri e sessione 2 oggi.
 */
function mockReview(today: string): { review: HomeReview; plan: Map<string, DayTask>; due: string } {
  const due = addDays(today, 1);
  const plan = new Map<string, DayTask>([
    [addDays(today, -1), { kind: "review", label: "Ripasso", detail: "sessione 1", subject: "Latino", topic: "Ablativo assoluto" }],
    [today, { kind: "review", label: "Ripasso", detail: "sessione 2", subject: "Latino", topic: "Ablativo assoluto" }],
    [due, { kind: "due", label: "Verifica", detail: "Latino", subject: "Latino", topic: "Ablativo assoluto" }],
  ]);
  return {
    due,
    plan,
    review: {
      dueLabel: due === addDays(today, 1) ? "Domani" : DAY_NAMES[weekdayIndex(due)],
      kind: "verifica",
      subject: "Latino",
      topic: "Ablativo assoluto",
      todaySession: {
        label: "sessione 2",
        detail: "righe 7–12 della versione di Cesare · circa 1 ora",
        href: HOME_LINKS.reviewSession(2),
      },
      planHref: HOME_LINKS.reviewPlan,
      eventHref: `/my/calendar?giorno=${due}`,
    },
  };
}

// TODO: argomento di Studia in corso dal backend (argomenti a 4 pezzi)
const MOCK_STUDY_RESUME: HomeStudyResume = {
  topic: "Participio perfetto",
  subject: "Latino",
  pieceIndex: 2,
  pieceTitle: "Come si forma in latino?",
  href: HOME_LINKS.studyPiece("participio-perfetto", 2),
};

// TODO: stagione ed episodio dal backend (flusso 8 del canvas)
const MOCK_SERIES: HomeSeries = {
  title: "Battaglie",
  episode: 3,
  totalEpisodes: 6,
  teaser: "I nemici sono alle porte del campo. Come va a finire?",
  href: HOME_LINKS.series,
};

// TODO: consiglio dal backend: ultimo argomento fatto in classe, ultimo errore o giorni senza tradurre (flusso 2)
const MOCK_TIP: HomeTip = {
  text: "Riprendi il participio perfetto: è l'ultimo argomento che hai fatto in classe.",
  cta: "Vai a Studia",
  href: HOME_LINKS.studyPiece("participio-perfetto", 2),
};

// TODO: livello e skill della materia dal backend
// Ordine e livelli come nella Home Journal approvata (docs/kit-journal/tavole/06-home-completa.png)
const SKILL_NAMES: Pick<HomeSkill, "name" | "emoji">[] = [
  { name: "Traduzione", emoji: "✍️" },
  { name: "Lessico", emoji: "📖" },
  { name: "Grammatica", emoji: "🧩" },
  { name: "Analisi", emoji: "🔍" },
];

// TODO: la nota dell'evento dal backend («Argomenti e cosa ha detto la prof»)
const MOCK_NOTE = "Chiedere alla prof se nella verifica c'è anche il gerundivo.";

/** TODO: note (promemoria) dal backend. Per ora: una oggi e una fra due giorni, come nella tavola 06 */
function mockNotes(today: string): Map<string, number> {
  return new Map([
    [today, 1],
    [addDays(today, 2), 1],
  ]);
}

function mockSkills(first: boolean): { subjectLevel: HomeSubjectLevel; skills: HomeSkill[] } {
  if (first) {
    return {
      subjectLevel: { subject: "Latino", level: 1, pointsToNext: 100 },
      skills: SKILL_NAMES.map((s) => ({ ...s, level: 1, pointsInLevel: 0, pointsToNext: 100 })),
    };
  }
  return {
    subjectLevel: { subject: "Latino", level: 3, pointsToNext: 35 },
    skills: [
      { ...SKILL_NAMES[0], level: 3, pointsInLevel: 70, pointsToNext: 30 },
      { ...SKILL_NAMES[1], level: 2, pointsInLevel: 45, pointsToNext: 55 },
      { ...SKILL_NAMES[2], level: 4, pointsInLevel: 25, pointsToNext: 75 },
      { ...SKILL_NAMES[3], level: 1, pointsInLevel: 85, pointsToNext: 15 },
    ],
  };
}

// TODO: video delle lezioni dal backend (fotogramma e pezzo da cui viene ogni video)
const MOCK_VIDEO_LESSONS: HomeVideoLesson[] = [
  { id: "v1", title: "Ablativo assoluto in 2 minuti", subject: "Latino", href: HOME_LINKS.studyPiece("ablativo-assoluto", 1), thumbnailUrl: null, durationLabel: "2 min" },
  { id: "v2", title: "Il participio congiunto", subject: "Latino", href: HOME_LINKS.studyPiece("participio-congiunto", 1), thumbnailUrl: null, durationLabel: "3 min" },
  { id: "v3", title: "Il verbo sum", subject: "Latino", href: HOME_LINKS.studyPiece("verbo-sum", 1), thumbnailUrl: null, durationLabel: "2 min" },
  { id: "v4", title: "La prima declinazione", subject: "Latino", href: HOME_LINKS.studyPiece("prima-declinazione", 1), thumbnailUrl: null, durationLabel: "4 min" },
];

/** Primo accesso: «Lezioni brevi per cominciare», si parte da come funziona BStudent */
const MOCK_FIRST_LESSONS: HomeVideoLesson[] = [
  { id: "f0", title: "Come funziona BStudent", subject: null, href: HOME_LINKS.howItWorks, thumbnailUrl: null, durationLabel: "1 min" },
  ...MOCK_VIDEO_LESSONS.slice(0, 3),
];

function characterImage(reference: string | null): string | null {
  if (!reference) return null;
  return reference.startsWith("/") || reference.startsWith("http") ? reference : null;
}

/* Letture condivise fra la barra in alto (layout) e la Home: cache() fa una sola chiamata per richiesta */

const getTopBar = cache(() => serverApi<TopBar>("/student/game/top-bar"));

/** Giorni di studio da lunedì a oggi (yyyy-mm-dd) */
const getStudiedDays = cache(async (): Promise<Set<string>> => {
  const today = todayIso();
  const studyTime = await serverApi<StudyTime>(
    `/student/progress/study-time?days=${weekdayIndex(today) + 1}`,
  ).catch(() => null);
  return new Set(
    (studyTime?.byDay ?? [])
      .filter((d) => d.theoryMinutes + d.exerciseMinutes > 0)
      .map((d) => d.date),
  );
});

export const getCharacter = cache(async (): Promise<HomeCharacter | null> => {
  const page = await serverApi<CharacterPage>("/student/game/character").catch(() => null);
  return page?.character
    ? {
        name: page.character.name,
        stageName: page.character.stageName,
        imageUrl: characterImage(page.character.imageReference),
      }
    : null;
});

/** Ritmo · XP per la barra in alto del telefono */
export async function getTopStats(): Promise<{ rhythm: HomeRhythm; xp: number }> {
  const [topBar, studied] = await Promise.all([getTopBar(), getStudiedDays()]);
  return {
    rhythm: { done: studied.size, target: RHYTHM_TARGET },
    xp: Number(topBar.xp) || 0,
  };
}

export async function getHomeData(user: LoggedUser, preview: HomePreview = null): Promise<HomeData> {
  const today = todayIso();
  const monday = addDays(today, -weekdayIndex(today));

  const [topBar, current, studiedDays, character] = await Promise.all([
    getTopBar(),
    // Solo per capire se lo studente ha già iniziato qualcosa: le missioni non compaiono più nella Home
    serverApi<CurrentMission[]>("/student/missions/current").catch(() => [] as CurrentMission[]),
    getStudiedDays(),
    getCharacter(),
  ]);

  const xp = Number(topBar.xp) || 0;
  const started = current.some((m) => m.status === "active" || m.status === "saved");

  // Primo accesso: nessuna attività. Con ?stato= si forza lo stato da rivedere.
  const isFirst = xp === 0 && !started && studiedDays.size === 0;
  const state: HomeState = preview === "primo" ? "first" : preview ? "returning" : isFirst ? "first" : "returning";
  const first = state === "first";

  // Verifica, Studia e Serie sono ancora finti: si vedono a chi torna
  const mock = first || preview === "libero" ? null : mockReview(today);
  const notes = mock ? mockNotes(today) : null;

  // Due settimane da lunedì: le prime 7 sono la settimana (Ritmo, telefono); tablet e desktop ne mostrano di più
  const agenda: WeekDay[] = Array.from({ length: AGENDA_DAYS }, (_, i) => {
    const date = addDays(monday, i);
    return {
      date,
      name: DAY_NAMES[i % 7],
      short: DAY_SHORT[i % 7],
      isToday: date === today,
      isPast: date < today,
      // In anteprima i giorni del ripasso già passati contano come studiati, come nel wireframe
      studied: first ? false : studiedDays.has(date) || (preview === "torna" && date < today && !!mock?.plan.has(date)),
      task: mock?.plan.get(date) ?? null,
      isDue: !!mock && date === mock.due,
      notes: notes?.get(date) ?? 0,
    };
  });

  const week = agenda.slice(0, 7);

  return {
    state,
    firstName: user.firstName ?? user.username ?? "",
    emailVerified: preview === "primo" ? false : user.emailVerified,
    xp: first ? 0 : xp,
    rhythm: { done: week.filter((d) => d.studied).length, target: RHYTHM_TARGET },
    week,
    agenda,
    review: mock?.review ?? null,
    studyResume: first ? null : MOCK_STUDY_RESUME,
    series: first ? null : MOCK_SERIES,
    tip: first || mock ? null : MOCK_TIP,
    ...mockSkills(first),
    videoLessons: first ? MOCK_FIRST_LESSONS : MOCK_VIDEO_LESSONS,
    character,
    note: mock ? MOCK_NOTE : null,
  };
}

