import StudentNav from "@/components/shell/StudentNav";
import StudentScene from "@/components/theme/StudentScene";
import { isAdmin, requireUser } from "@/lib/api-server";
import { getTopStats } from "@/lib/home-server";

// Cornice dell'area studente: sfondo scelto + navigazione (striscia a sinistra da 768px, due barre sul telefono).
// La vecchia sidebar e la navbar (components/dashboard/sidebar) non sono più usate qui; i file restano.
// TODO: gli account solo genitore (senza studentId) avranno un'area dedicata
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  // Vite · Ritmo · XP per la barra del telefono; senza profilo studente (o backend giù) la barra resta senza
  const stats = await getTopStats().catch(() => null);

  return (
    <StudentScene>
      <StudentNav showAdminLink={isAdmin(user)} stats={stats} />
      <main className="px-5 pb-28 pt-20 md:pl-[136px] md:pr-10 md:pb-10 md:pt-8 xl:pl-[160px] xl:pr-16">{children}</main>
    </StudentScene>
  );
}
