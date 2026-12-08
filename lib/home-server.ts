import { cache } from "react";
import { serverApi } from "@/lib/api-server";
import { missionHref } from "@/lib/courses";
import type { LoggedUser } from "@/types/auth";
import type { CurrentMission } from "@/types/courses";
import type { StudyTime } from "@/types/progress";
import type {
  DayTask,
  HomeCharacter,
  HomeCommitment,
  HomeData,
  HomeLives,
  HomeRhythm,
  HomeState,
  HomeVideoLesson,
  WeekDay,
} from "@/types/home";
import { DAY_NAMES, DAY_SHORT, addDays, todayIso, weekdayIndex } from "@/lib/dates";

/* =====================================================================
   Dati della Home dello studente.
   Reali: vite, XP e sfida del giorno (/student/game/top-bar), missione da
   riprendere (/student/missions/current), giorni di studio della settimana
   (/student/progress/study-time), personaggio (/student/game/character).
   Finti, con TODO, perché il backend non li ha ancora: impegni e piano dei
   giorni, giorni di studio scelti (obiettivo del Ritmo), video delle lezioni.
   ===================================================================== */

interface TopBar {
  lives: HomeLives;
  xp: number | string;
  stage: number;
  dailyChallenge: { passedToday: number; target: number; completed: boolean; lifeAwarded: boolean };
}

interface CharacterPage {
  character: { name: string; stageName: string | null; imageReference: string | null } | null;
}

/** Giorni della «tua organizzazione» su tablet e desktop: questa settimana e la prossima */
const AGENDA_DAYS = 14;

// TODO: obiettivo del Ritmo scelto dallo studente (blueprint Percorsi e impegni §11), oggi fisso
const RHYTHM_TARGET = 3;

/** Stato di anteprima scelto con ?stato= (solo in sviluppo, per rivedere i tre wireframe) */
export type HomePreview = "primo" | "impegno" | "zero-vite" | null;

export function parseHomePreview(value: unknown): HomePreview {
  if (process.env.NODE_ENV === "production") return null;
  return value === "primo" || value === "impegno" || value === "zero-vite" ? value : null;
}

/**
 * TODO: impegni e piano dal backend (blueprint Percorsi e impegni §5 e §15, sezione Calendario).
 * Per ora un impegno finto: verifica domani, con le task dei giorni prima.
 */
function mockCommitment(today: string): { commitment: HomeCommitment; plan: Map<string, DayTask>; due: string } {
  const due = addDays(today, 1);
  const plan = new Map<string, DayTask>([
    [addDays(today, -2), { kind: "mission", label: "Missione", detail: "tappe 1–3" }],
    [addDays(today, -1), { kind: "mission", label: "Missione", detail: "tappe 4–5" }],
    [today, { kind: "gym", label: "Palestra", detail: "10 esercizi · 20 min" }],
    [due, { kind: "due", label: "Verifica", detail: "Ablativo assoluto" }],
  ]);
  return {
    due,
    plan,
    commitment: {
      dueLabel: `Per ${DAY_NAMES[weekdayIndex(due)].toLowerCase()}`,
      kind: "verifica",
      subject: "Latino",
      title: "Ablativo assoluto",
      description: "Oggi ti alleni in Palestra sugli esercizi dell'argomento.",
      todayAction: { label: "Inizia gli esercizi di oggi", href: "/my/exercises" },
    },
  };
}

// TODO: video delle lezioni dal backend (lezioni con video già lette, o consigliate per l'impegno)
const MOCK_VIDEO_LESSONS: HomeVideoLesson[] = [
  { id: "v1", title: "Ablativo assoluto in 2 minuti", subject: "Latino", href: "/my/notebook", thumbnailUrl: null, durationLabel: "2 min" },
  { id: "v2", title: "Il participio congiunto", subject: "Latino", href: "/my/notebook", thumbnailUrl: null, durationLabel: "3 min" },
  { id: "v3", title: "Il verbo sum", subject: "Latino", href: "/my/notebook", thumbnailUrl: null, durationLabel: "2 min" },
  { id: "v4", title: "La prima declinazione", subject: "Latino", href: "/my/notebook", thumbnailUrl: null, durationLabel: "4 min" },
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

/** Vite · Ritmo · XP per la barra in alto del telefono */
export async function getTopStats(): Promise<{ lives: HomeLives; rhythm: HomeRhythm; xp: number }> {
  const [topBar, studied] = await Promise.all([getTopBar(), getStudiedDays()]);
  return {
    lives: topBar.lives,
    rhythm: { done: studied.size, target: RHYTHM_TARGET },
    xp: Number(topBar.xp) || 0,
  };
}

export async function getHomeData(user: LoggedUser, preview: HomePreview = null): Promise<HomeData> {
  const today = todayIso();
  const monday = addDays(today, -weekdayIndex(today));

  const [topBar, current, studiedDays, character] = await Promise.all([
    getTopBar(),
    serverApi<CurrentMission[]>("/student/missions/current").catch(() => [] as CurrentMission[]),
    getStudiedDays(),
    getCharacter(),
  ]);

  const xp = Number(topBar.xp) || 0;
  const openMission = current.find((m) => m.status === "active" || m.status === "saved") ?? null;

  // Stato: impegni ancora finti, quindi senza anteprima c'è l'impegno finto tranne al primo accesso
  const isFirst = xp === 0 && !openMission && studiedDays.size === 0;
  let state: HomeState = preview === "primo" ? "first" : preview ? "commitment" : isFirst ? "first" : "commitment";
  const mock = state === "commitment" ? mockCommitment(today) : null;
  if (state === "commitment" && !mock) state = "noCommitment";

  const lives: HomeLives =
    preview === "zero-vite"
      ? { ...topBar.lives, lives: 0, rechargeAt: topBar.lives.rechargeAt ?? new Date(Date.now() + 2 * 3600_000).toISOString() }
      : topBar.lives;

  // Due settimane da lunedì: le prime 7 sono la settimana (Ritmo, telefono); tablet e desktop ne mostrano di più
  const agenda: WeekDay[] = Array.from({ length: AGENDA_DAYS }, (_, i) => {
    const date = addDays(monday, i);
    return {
      date,
      name: DAY_NAMES[i % 7],
      short: DAY_SHORT[i % 7],
      isToday: date === today,
      isPast: date < today,
      studied: studiedDays.has(date) || (preview !== null && preview !== "primo" && !!mock && date < today && mock.plan.has(date)),
      task: mock?.plan.get(date) ?? null,
      isDue: !!mock && date === mock.due,
    };
  });

  const week = agenda.slice(0, 7);
  const isPreviewFirst = preview === "primo";

  return {
    state,
    firstName: user.firstName ?? user.username ?? "",
    emailVerified: isPreviewFirst ? false : user.emailVerified,
    lives,
    xp: isPreviewFirst ? 0 : xp,
    rhythm: { done: week.filter((d) => d.studied).length, target: RHYTHM_TARGET },
    week,
    agenda,
    commitment: mock?.commitment ?? null,
    challenge: {
      passedToday: topBar.dailyChallenge.passedToday,
      target: topBar.dailyChallenge.target,
      completed: topBar.dailyChallenge.completed,
    },
    mission:
      openMission && !isPreviewFirst
        ? {
            title: openMission.missionTitle,
            subjectName: openMission.subjectName,
            href: missionHref(openMission.courseSlug, openMission.missionSlug),
            // TODO: tappe fatte/totali della missione in corso (oggi /student/missions/current non le dà)
            stepsDone: null,
            stepsTotal: null,
          }
        : null,
    videoLessons: isPreviewFirst ? [] : MOCK_VIDEO_LESSONS,
    character,
  };
}
