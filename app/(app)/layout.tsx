import { JournalShell } from "@/components/journal/JournalShell";
import { isAdmin, requireUser } from "@/lib/api-server";

// Cornice dell'area studente: guscio del kit «Journal» (fondo notte e navigazione).
// La vecchia cornice «Notte» (components/shell/StudentNav, components/theme/StudentScene) non è più usata qui; i file restano.
// TODO: gli account solo genitore (senza studentId) avranno un'area dedicata
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <JournalShell firstName={user.firstName ?? user.username ?? ""} showAdminLink={isAdmin(user)}>
      {children}
    </JournalShell>
  );
}
