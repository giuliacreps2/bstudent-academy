import type { ReactNode } from "react";
import JournalNav from "@/components/journal/JournalNav";

/* =====================================================================
   Guscio comune dell'area studente (kit «Journal»): layout (app), (mission) e (play).
   - Fondo notte con il cielo viola in alto, font Akt e ruoli del kit Notte rimappati (.j-scene).
     data-theme="notte" tiene validi i token di ruolo dei componenti non ancora rifatti.
   - Navigazione con le emoji e sempre l'etichetta: barra in basso sul telefono, barra laterale da md.
   - Margini della Home: px-4; md:pl-[128px] md:pr-10; xl:pl-[152px] xl:pr-16; contenuto max 1120px.
   - nav={false}: pagina a tutto schermo per concentrarsi (svolgimento in (play)); restano fondo e margini.
   ===================================================================== */

export function JournalShell({
  children,
  nav = true,
  firstName = "",
  showAdminLink = false,
}: {
  children: ReactNode;
  nav?: boolean;
  /** Nome sul diario e su «Io», nello zaino della barra */
  firstName?: string;
  showAdminLink?: boolean;
}) {
  return (
    <div data-theme="notte" className="j-scene min-h-screen">
      {nav && <JournalNav firstName={firstName} showAdminLink={showAdminLink} />}
      <main
        className={
          nav
            ? "px-4 pb-28 pt-8 md:pb-12 md:pl-[128px] md:pr-10 md:pt-10 xl:pl-[152px] xl:pr-16"
            : "px-4 pb-12 pt-8 md:px-10 md:pt-10 xl:px-16"
        }
      >
        <div className="mx-auto w-full max-w-[1120px]">{children}</div>
      </main>
    </div>
  );
}
