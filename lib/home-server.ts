import { cookies } from "next/headers";
import { cache } from "react";
import { serverApi } from "@/lib/api-server";
import { HOME_LINKS } from "@/lib/home-links";
import { READ_COOKIE, closedCookie, closedValue, type HomeClosable } from "@/lib/homeAnswers";
import { episodeTip, pickIdeas, pickNotices, pickSubscription, pickTip, pickTop, showsPackIntro } from "@/lib/homeTop";
import { defaultFacts, previewFacts } from "@/lib/mvp/homeStates";
import type { LoggedUser } from "@/types/auth";
import type { CurrentMission } from "@/types/courses";
import type { StudyTime } from "@/types/progress";
import type {
  DayTask,
  HomeCharacter,
  HomeData,
  HomeExam,
  HomeRhythm,
  HomeSeries,
  HomeSkill,
  HomeStudyResume,
  HomeSubjectLevel,
  HomeVideoLesson,
  WeekDay,
} from "@/types/home";
import { DAY_NAMES, DAY_SHORT, addDays, todayIso, weekdayIndex } from "@/lib/dates";

/* =====================================================================
   Dati della Home dello studente (Home rivista: Home01 e Home02).
   Reali: XP (/student/game/top-bar), giorni di studio della settimana
   (/student/progress/study-time), personaggio (/student/game/character).
   Finti, con TODO, perché il backend non li ha ancora: verifiche, ripassi, consiglio e
   righe piccole (lib/mvp/homeStates; cosa si vede lo decide lib/homeTop), argomento di Studia a pezzi, Serie,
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

/** I segni nel calendario: i ripassi e il giorno della prova */
function planOf(exams: HomeExam[]): Map<string, DayTask> {
  const plan = new Map<string, DayTask>();
  for (const { kind, subject, topic, dueDate, sessions } of exams) {
    for (const s of sessions) plan.set(s.date, { kind: "review", label: "Ripasso", detail: `${s.n} di ${s.total}`, subject, topic });
    if (dueDate) plan.set(dueDate, { kind: "due", label: kind === "verifica" ? "Verifica" : "Interrogazione", detail: subject, subject, topic });
  }
  return plan;
}

// TODO: argomento di Studia in corso dal backend (argomenti a 4 pezzi)
const MOCK_STUDY_RESUME: HomeStudyResume = {
  topic: "Participio perfetto",
  subject: "Latino",
  pieceIndex: 2,
  totalPieces: 5,
  pieceTitle: "Come si forma in latino?",
  href: HOME_LINKS.studyPiece("participio-perfetto", 2),
};

// TODO: stagione ed episodio dal backend (flusso 8 del canvas)
const MOCK_SERIES: HomeSeries = {
  title: "Battaglie",
  episode: 3,
  totalEpisodes: 12,
  teaser: "I nemici sono alle porte del campo. Come va a finire?",
  minutes: 2,
  href: HOME_LINKS.series,
};

// TODO: livello e skill della materia dal backend
// Ordine e livelli come nella Home Journal approvata (docs/kit-journal/tavole/06-home-completa.png)
const SKILL_NAMES: Pick<HomeSkill, "name" | "emoji">[] = [
  { name: "Traduzione", emoji: "✍️" },
  { name: "Lessico", emoji: "📖" },
  { name: "Grammatica", emoji: "🧩" },
  { name: "Analisi", emoji: "🔍" },
];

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

/** Cosa ha chiuso oggi («Non oggi», avviso dell'email) */
async function isClosed(what: HomeClosable, value: string): Promise<boolean> {
  return (await cookies()).get(closedCookie(what))?.value === value;
}

/** Le notifiche già lette da questo studente */
async function getReadNotices(userId: number): Promise<string[]> {
  const [id, ...read] = ((await cookies()).get(READ_COOKIE)?.value ?? "").split(".");
  return id === String(userId) ? read : [];
}

/** preview: il valore di ?stato=, che vale solo in sviluppo (lib/mvp/homeStates) */
export async function getHomeData(user: LoggedUser, preview?: unknown): Promise<HomeData> {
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

  // Primo accesso: nessuna attività
  const isFirst = xp === 0 && !started && studiedDays.size === 0;
  const chosen = previewFacts(preview, today, user.userId);
  const base = chosen ?? defaultFacts(isFirst, today, user.userId);
  const facts = { ...base, emailVerified: base.emailVerified ?? user.emailVerified };
  const first = facts.firstAccess;

  // Nell'anteprima le chiusure non contano: ogni link mostra sempre il suo stato
  const closeValue = chosen ? null : closedValue(user.userId, today);
  const [askClosed, restClosed, emailClosed] = closeValue
    ? await Promise.all([isClosed("ask", closeValue), isClosed("rest", closeValue), isClosed("email", closeValue)])
    : [false, false, false];

  const top = pickTop(facts, today, askClosed);
  const series = first ? null : MOCK_SERIES;
  const tip = pickTip(facts, series);
  const episode = episodeTip(series);
  const plan = planOf(facts.exams);
  const dueDays = new Set(facts.exams.map((e) => e.dueDate));

  // Due settimane da lunedì: le prime 7 sono la settimana (Ritmo, telefono); tablet e desktop ne mostrano di più
  const agenda: WeekDay[] = Array.from({ length: AGENDA_DAYS }, (_, i) => {
    const date = addDays(monday, i);
    return {
      date,
      name: DAY_NAMES[i % 7],
      short: DAY_SHORT[i % 7],
      isToday: date === today,
      isPast: date < today,
      studied: !first && studiedDays.has(date),
      task: plan.get(date) ?? null,
      isDue: dueDays.has(date),
      // TODO: note (promemoria) dal backend
      notes: 0,
    };
  });

  const week = agenda.slice(0, 7);

  return {
    first,
    top,
    subscriptionEnds: pickSubscription(facts, today),
    notices: {
      list: pickNotices(facts, today, emailClosed),
      readIds: chosen ? [] : await getReadNotices(user.userId),
      userId: chosen ? null : user.userId,
    },
    tip,
    ideas: pickIdeas(top, tip, episode, today, restClosed),
    episode,
    trialActive: facts.trialActive,
    packIntro: showsPackIntro(facts),
    packs: facts.packs,
    today,
    closeValue,
    firstName: user.firstName ?? user.username ?? "",
    xp: first ? 0 : xp,
    rhythm: { done: week.filter((d) => d.studied).length, target: RHYTHM_TARGET },
    week,
    agenda,
    studyResume: first ? null : MOCK_STUDY_RESUME,
    series,
    ...mockSkills(first),
    videoLessons: first ? MOCK_FIRST_LESSONS : MOCK_VIDEO_LESSONS,
    character,
  };
}
