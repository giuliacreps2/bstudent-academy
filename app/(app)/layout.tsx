import { cookies } from "next/headers";
import { JournalShell } from "@/components/journal/JournalShell";
import { isAdmin, requireUser } from "@/lib/api-server";
import { NAV_COOKIE, NAV_OPEN } from "@/lib/navPreference";

// Cornice dell'area studente: guscio del kit «Journal» (fondo notte e navigazione).
// La vecchia cornice «Notte» (components/shell/StudentNav, components/theme/StudentScene) non è più usata qui; i file restano.
// TODO: gli account solo genitore (senza studentId) avranno un'area dedicata
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const navOpen = (await cookies()).get(NAV_COOKIE)?.value === NAV_OPEN;
  return (
    <JournalShell firstName={user.firstName ?? user.username ?? ""} showAdminLink={isAdmin(user)} navOpen={navOpen}>
      {children}
    </JournalShell>
  );
}
