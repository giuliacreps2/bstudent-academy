"use client";

import { useSyncExternalStore } from "react";
import { NAV_COOKIE, NAV_OPEN } from "@/lib/navPreference";

const ONE_YEAR = 60 * 60 * 24 * 365;

// Scelta fatta in questa visita (solo nel browser): vale anche se Next riusa un layout già in cache
let lastChoice: boolean | undefined;
const listeners = new Set<() => void>();

/** Aperta o ridotta, uguale per la barra laterale e per ☰ in alto (TopBar) */
export function useNavOpen(fromCookie: boolean): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => lastChoice ?? fromCookie,
    () => fromCookie,
  );
}

export function saveNavOpen(open: boolean) {
  lastChoice = open;
  document.cookie = `${NAV_COOKIE}=${open ? NAV_OPEN : "closed"}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  listeners.forEach((listener) => listener());
}
