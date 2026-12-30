import type { ReactNode } from "react";
import { AppNav } from "@/components/navigation/AppNav";
import { NavSpace } from "@/components/navigation/NavSpace";

/* =====================================================================
   Guscio comune dell'area studente (kit «Journal»): layout (app), (mission) e (play).
   - Fondo notte con il cielo viola in alto, font Akt e ruoli del kit Notte rimappati (.j-scene).
     data-theme="notte" tiene validi i token di ruolo dei componenti non ancora rifatti.
   - Navigazione (components/navigation/AppNav): barra in basso sul telefono, barra laterale da md.
   - Margini della Home: px-4; da md 32px dopo la barra e 40px a destra; da xl 56px e 64px; contenuto max 1120px.
     La barra è larga 84px ridotta e 304px aperta: main segue data-open della barra (peer/nav).
   - bar: barra in alto a tutta larghezza (components/navigation/TopBar), al posto della navigazione.
   - nav="space": niente navigazione, ma da md resta il suo posto vuoto, così il centro della pagina non si sposta.
   - nav={false}: pagina a tutto schermo per concentrarsi (svolgimento in (play)); restano fondo e margini.
   ===================================================================== */

export function JournalShell({
  children,
  nav = true,
  bar,
  firstName = "",
  showAdminLink = false,
  navOpen = false,
}: {
  children: ReactNode;
  nav?: boolean | "space";
  bar?: ReactNode;
  /** Nome sul diario nello zaino e iniziale su «Io» */
  firstName?: string;
  showAdminLink?: boolean;
  /** Barra laterale aperta all'arrivo */
  navOpen?: boolean;
}) {
  return (
    <div data-theme="notte" className="j-scene min-h-screen">
      {nav === "space" && <NavSpace initialOpen={navOpen} />}
      {nav === true && <AppNav firstName={firstName} showAdminLink={showAdminLink} initialOpen={navOpen} />}
      {bar}
      <main
        className={
          nav
            ? `${nav === "space" ? "pb-12" : "pb-28"} px-4 pt-8 transition-[padding] duration-200 motion-reduce:transition-none md:pb-12 md:pl-[116px] md:pr-10 md:pt-10 md:peer-data-[open=true]/nav:pl-[336px] xl:pl-[140px] xl:pr-16 xl:peer-data-[open=true]/nav:pl-[360px]`
            : `px-4 pb-12 md:px-10 xl:px-16 ${bar ? "pt-[92px] md:pt-[125px]" : "pt-8 md:pt-10"}`
        }
      >
        <div className="mx-auto w-full max-w-[1120px]">{children}</div>
      </main>
    </div>
  );
}
