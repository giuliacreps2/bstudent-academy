"use client";

import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import type { StudyStepKey } from "@/types/study";

/* =====================================================================
   Studia: avanzamento dello studente, salvato nel browser (localStorage).
   Serve per «Riprendi», per la pagina del libro che torna nei pezzi e per
   riprendere la versione dalla riga a cui si era arrivati (README §5).
   TODO (backend): salvare sul server; si cambia solo questo file.
   ===================================================================== */

export interface StudyProgress {
  /** Ultima pagina aperta dell'argomento: dove porta «Riprendi» */
  lastHref: string | null;
  /** Titolo del passo dove si è rimasti (es. «Pezzo 2 di 4») */
  lastLabel: string | null;
  /** Passi di «Come lo studiamo» finiti (StudyStepKey) */
  stepsDone: string[];
  bookPage: string;
  noBook: boolean;
  /** Parole difficili: true = «Lo so», false = «Non lo so» */
  words: Record<string, boolean>;
  /** Ridilli per pezzo */
  ridilli: Record<number, { text: string; checked: string[] }>;
  /** Esercizi: «first» = giusto al primo colpo */
  exercises: Record<number, "first" | "right">;
  /** Righe della versione giuste e testi scritti */
  versionAnswers: Record<number, string>;
  versionRight: number[];
  versionContextSeen: boolean;
  chainRight: number[];
  done: boolean;
}

const EMPTY: StudyProgress = {
  lastHref: null,
  lastLabel: null,
  stepsDone: [],
  bookPage: "",
  noBook: false,
  words: {},
  ridilli: {},
  exercises: {},
  versionAnswers: {},
  versionRight: [],
  versionContextSeen: false,
  chainRight: [],
  done: false,
};

const PREFIX = "bs-studia:";
const EVENT = "bs-studia-change";

const key = (slug: string) => `${PREFIX}${slug}`;

function read(raw: string | null): StudyProgress {
  if (!raw) return EMPTY;
  try {
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<StudyProgress>) };
  } catch {
    return EMPTY;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function saveProgress(slug: string, update: (p: StudyProgress) => StudyProgress) {
  const next = update(read(localStorage.getItem(key(slug))));
  localStorage.setItem(key(slug), JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

/** Avanzamento di un argomento; null finché la pagina non è nel browser */
export function useStudyProgress(slug: string): [StudyProgress | null, (update: (p: StudyProgress) => StudyProgress) => void] {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key(slug)) ?? "",
    () => null,
  );
  const progress = useMemo(() => (raw === null ? null : read(raw)), [raw]);
  const save = useCallback((update: (p: StudyProgress) => StudyProgress) => saveProgress(slug, update), [slug]);
  return [progress, save];
}

/** Argomenti iniziati (Studia01): slug con l'ultima pagina aperta */
function readStarted(): string {
  const out: { slug: string; lastHref: string; lastLabel: string | null; done: boolean }[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (!k?.startsWith(PREFIX)) continue;
    const p = read(localStorage.getItem(k));
    if (p.lastHref) out.push({ slug: k.slice(PREFIX.length), lastHref: p.lastHref, lastLabel: p.lastLabel, done: p.done });
  }
  out.sort((a, b) => a.slug.localeCompare(b.slug));
  return JSON.stringify(out);
}

export function useStartedTopics() {
  const raw = useSyncExternalStore(subscribe, readStarted, () => null);
  return useMemo(
    () => (raw === null ? null : (JSON.parse(raw) as { slug: string; lastHref: string; lastLabel: string | null; done: boolean }[])),
    [raw],
  );
}

/** Segna un passo come finito */
export function markStepDone(slug: string, step: StudyStepKey) {
  saveProgress(slug, (p) => (p.stepsDone.includes(step) ? p : { ...p, stepsDone: [...p.stepsDone, step] }));
}

/** Ricorda la pagina aperta: è dove porterà «Riprendi» */
export function useTrackVisit(slug: string, href: string, label: string) {
  useEffect(() => {
    saveProgress(slug, (p) => ({ ...p, lastHref: href, lastLabel: label }));
  }, [slug, href, label]);
}
