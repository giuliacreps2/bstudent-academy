"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { ExamNote, ExamNoteChange, ExamNoteContent } from "@/types/examNote";

/* =====================================================================
   La nota della verifica: l'unico punto che la legge e la salva.
   Chi la mostra usa useExamNote(examId): tutte le copie (Home, poi Calendario) hanno sempre lo stesso testo.
   TODO (backend): si cambiano solo fetchNote e storeNote. Sono già asincrone e possono fallire.
   Per ora localStorage: una voce per verifica, con la nota e le sue modifiche.
   ===================================================================== */

export const EXAM_NOTE_MAX = 200;

export type ExamNoteState =
  | { status: "loading" | "error"; note: null }
  /** note: null se non è mai stata scritta */
  | { status: "ready"; note: ExamNote | null };

const LOADING: ExamNoteState = { status: "loading", note: null };

export function sameContent(a: ExamNoteContent, b: ExamNoteContent): boolean {
  return a.text === b.text && a.tags.length === b.tags.length && a.tags.every((t) => b.tags.includes(t));
}

/** crypto.randomUUID non c'è su http fuori da localhost (es. il telefono che apre il computer in rete) */
export function newId(): string {
  return crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
}

/* ---------- Dove stanno i dati: da sostituire con il backend ---------- */

const PREFIX = "bs-exam-note:";

interface StoredNote {
  note: ExamNote;
  changes: ExamNoteChange[];
}

function readStored(examId: string): StoredNote | null {
  const raw = localStorage.getItem(PREFIX + examId);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredNote;
  } catch {
    return null;
  }
}

async function fetchNote(examId: string): Promise<ExamNote | null> {
  return readStored(examId)?.note ?? null;
}

/**
 * Salva la nota e registra la modifica. Tutti i salvataggi di una stessa scrittura hanno lo stesso changeId:
 * ne resta una modifica sola, con il testo e i tag che c'erano prima di cominciare; se alla fine è tornato tutto com'era, nessuna.
 * Così la modifica c'è anche se la pagina si chiude a metà.
 */
async function storeNote(
  examId: string,
  content: ExamNoteContent,
  changeId: string,
  completedLines?: string[],
): Promise<ExamNote | null> {
  const stored = readStored(examId);
  const before = stored?.note ?? null;
  if (sameContent(before ?? { text: "", tags: [] }, content)) return before;

  const now = new Date().toISOString();
  const note: ExamNote = {
    id: before?.id ?? newId(),
    examId,
    ...content,
    createdAt: before?.createdAt ?? now,
    updatedAt: now,
    version: (before?.version ?? 0) + 1,
  };
  const changes = stored?.changes ?? [];
  const started = changes.find((c) => c.id === changeId);
  const change: ExamNoteChange = {
    id: changeId,
    noteId: note.id,
    kind: completedLines ? "completed" : "edited",
    completedLines: completedLines ?? [],
    previousText: started ? started.previousText : (before?.text ?? ""),
    previousTags: started ? started.previousTags : (before?.tags ?? []),
    changedAt: now,
  };
  const others = changes.filter((c) => c.id !== changeId);
  const changed = !sameContent({ text: change.previousText, tags: change.previousTags }, content);
  const next: StoredNote = { note, changes: changed ? [...others, change] : others };
  localStorage.setItem(PREFIX + examId, JSON.stringify(next));
  return note;
}

/* ---------- La copia in memoria, uguale per tutti ---------- */

const states = new Map<string, ExamNoteState>();
const listeners = new Set<() => void>();

function setState(examId: string, state: ExamNoteState) {
  states.set(examId, state);
  listeners.forEach((l) => l());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export async function loadExamNote(examId: string): Promise<void> {
  try {
    setState(examId, { status: "ready", note: await fetchNote(examId) });
  } catch {
    // Se una nota è già a schermo resta quella
    if (states.get(examId)?.status !== "ready") setState(examId, { status: "error", note: null });
  }
}

/**
 * Salva e aggiorna tutte le copie. Se non riesce lancia l'errore e la nota a schermo resta quella di prima.
 * completed: sono le righe segnate come fatte; non fa niente se intanto la nota è cambiata da un'altra parte.
 */
export async function saveExamNote(
  examId: string,
  content: ExamNoteContent,
  changeId: string,
  completed?: { lines: string[]; version: number },
): Promise<void> {
  if (completed && states.get(examId)?.note?.version !== completed.version) return;
  const clean = { text: content.text.trim().slice(0, EXAM_NOTE_MAX), tags: content.tags };
  setState(examId, { status: "ready", note: await storeNote(examId, clean, changeId, completed?.lines) });
}

export function useExamNote(examId: string): ExamNoteState {
  const state = useSyncExternalStore(
    subscribe,
    useCallback(() => states.get(examId) ?? LOADING, [examId]),
    () => LOADING,
  );

  useEffect(() => {
    void loadExamNote(examId);
    // Cambiata in un'altra scheda
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === PREFIX + examId) void loadExamNote(examId);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [examId]);

  return state;
}
