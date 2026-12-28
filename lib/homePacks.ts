"use client";

import { useSyncExternalStore } from "react";
import type { BustinaPalette } from "@/components/journal/Bustina";
import type { HomePacks, HomeSticker } from "@/lib/mvp/home";

/* =====================================================================
   Le bustine già strappate in questa visita: le leggono il bottone in alto e la scatola, che così cambiano insieme.
   Valgono finché non si ricarica la pagina.
   TODO (backend): openPack salva davvero; si cambia solo questo file.
   ===================================================================== */

/** Quante bustine ha strappato, per ogni gruppo di dati (HomePacks.id) */
const opened = new Map<string, number>();
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

/** Una bustina strappata: lo sticker passa nella collezione */
export function openPack(id: string) {
  opened.set(id, (opened.get(id) ?? 0) + 1);
  listeners.forEach((l) => l());
}

const PALETTES: BustinaPalette[] = ["coral", "mint", "holo"];

export interface PacksNow {
  /** Gli sticker nelle bustine ancora chiuse, una per bustina */
  toOpen: HomeSticker[];
  found: HomeSticker[];
  /** Non ha ancora fatto versioni né trovato sticker */
  first: boolean;
  /** Il colore della bustina n da adesso: 0 è quella di turno, da aprire o che si riempie */
  palette: (n: number) => BustinaPalette;
}

export function usePacks(packs: HomePacks): PacksNow {
  const count = useSyncExternalStore(
    subscribe,
    () => opened.get(packs.id) ?? 0,
    () => 0,
  );
  const toOpen = packs.toOpen.slice(count);
  const found = [...packs.found, ...packs.toOpen.slice(0, count)];
  return {
    toOpen,
    found,
    first: packs.done === 0 && toOpen.length === 0 && found.length === 0,
    palette: (n) => PALETTES[(count + n) % PALETTES.length],
  };
}
