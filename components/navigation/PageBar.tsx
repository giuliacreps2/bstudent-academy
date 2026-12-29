import { PackButton } from "@/components/home/PackButton";
import { Brand } from "@/components/navigation/Brand";
import { MeAvatar } from "@/components/navigation/MeAvatar";
import { AuthorSearch } from "@/components/version/AuthorSearch";
import type { HomePacks } from "@/lib/mvp/home";

/* =====================================================================
   Le barre in alto delle due pagine di scelta della Versione, con gli stessi pezzi della Home.
   Tutto è alto 48px, tranne la bustina che è un po' più grande.
   - AccountPackBar: account a sinistra, bustina a destra (scelta della materia)
   - SearchBar: ricerca degli autori, bloccata, e bustina; sul telefono BStudent a sinistra (versione consigliata)
   ===================================================================== */

type Packs = { packs: HomePacks; trialActive: boolean };

/** Alta come la bustina: il titolo sta alla stessa altezza in tutte le pagine */
const BAR = "relative z-20 flex min-h-[61px] items-center justify-between gap-3";

export function AccountPackBar({ showAdminLink, packs, trialActive }: { showAdminLink?: boolean } & Packs) {
  return (
    <div className={BAR}>
      <MeAvatar showAdminLink={showAdminLink} size={48} />
      <PackButton packs={packs} trialActive={trialActive} />
    </div>
  );
}

export function SearchBar({ packs, trialActive }: Packs) {
  return (
    <div className={BAR}>
      <Brand className="md:hidden" />
      {/* Sul telefono la lente sta accanto alla bustina, come nella Home */}
      <div className="flex items-center gap-2 md:flex-1 md:gap-6">
        <AuthorSearch className="md:flex-1" />
        <PackButton packs={packs} trialActive={trialActive} />
      </div>
    </div>
  );
}
