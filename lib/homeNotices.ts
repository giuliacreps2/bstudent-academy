"use client";

import { useSyncExternalStore } from "react";
import { saveNoticesRead } from "@/lib/homeAnswers";
import type { HomeNotices } from "@/types/home";

/* =====================================================================
   Quali notifiche sono lette. Parte da quelle che dice il server, poi vale l'ultima scelta fatta in questa visita:
   così tornando indietro alla Home una notifica letta resta letta.
   TODO (backend): salvare davvero; si cambia solo saveNoticesRead (lib/homeAnswers).
   ===================================================================== */

let current: { userId: number | null; ids: string[] } | null = null;
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function useReadNotices({ readIds, userId }: HomeNotices) {
  const now = useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
  const read = now && now.userId === userId ? now.ids : readIds;

  const save = (ids: string[]) => {
    current = { userId, ids };
    // Nell'anteprima non si ricorda: ricaricando tornano da leggere
    if (userId !== null) saveNoticesRead(userId, ids);
    listeners.forEach((l) => l());
  };

  return {
    isRead: (id: string) => read.includes(id),
    markRead: (...ids: string[]) => save([...new Set([...read, ...ids])]),
    markUnread: (id: string) => save(read.filter((r) => r !== id)),
  };
}
