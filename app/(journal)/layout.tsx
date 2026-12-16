import { Akt } from "next/font/google";
import JournalNav from "@/components/journal/JournalNav";
import { isAdmin, requireUser } from "@/lib/api-server";

// Prova del kit «Journal» (16/12/2026): solo la Home dello studente usa questa cornice.
// Le altre pagine dello studente restano in (app) con il kit «BStudent Notte».
// data-theme="notte" tiene validi i token Notte per i componenti condivisi (es. il promemoria email).

const akt = Akt({
  subsets: ["latin", "latin-ext"],
  variable: "--font-akt-loaded",
  display: "swap",
  // next/font non ha le metriche di Akt per il font di riserva
  adjustFontFallback: false,
});

export default async function JournalLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div data-theme="notte" className={`${akt.variable} j-scene min-h-screen`}>
      <JournalNav showAdminLink={isAdmin(user)} />
      <main className="px-4 pb-28 pt-8 md:pb-12 md:pl-[128px] md:pr-10 md:pt-10 xl:pl-[152px] xl:pr-16">{children}</main>
    </div>
  );
}
