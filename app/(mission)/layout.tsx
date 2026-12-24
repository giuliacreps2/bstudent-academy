import type { ReactNode } from "react";
import { JournalShell } from "@/components/journal/JournalShell";
import { isAdmin, requireUser } from "@/lib/api-server";

// Mappa del corso e scheda di una tappa: guscio comune del kit «Journal» (fondo notte e navigazione).
// L'illustrazione di fondo (/land.png) non si usa più: il fondo è uno solo, la Notte (README regola 1).
export default async function MissionLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  return (
    <JournalShell firstName={user.firstName ?? user.username ?? ""} showAdminLink={isAdmin(user)}>
      {children}
    </JournalShell>
  );
}
