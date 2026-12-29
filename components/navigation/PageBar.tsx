import { AaButton } from "@/components/flow/AaButton";
import { PackButton } from "@/components/home/PackButton";
import { MeAvatar } from "@/components/navigation/MeAvatar";
import { AuthorSearch } from "@/components/version/AuthorSearch";
import type { HomePacks } from "@/lib/mvp/home";

/* =====================================================================
   Le tre barre in alto delle pagine, con gli stessi pezzi della Home. «Aa» c'è sempre.
   Tutto è alto 48px, tranne la bustina che è un po' più grande.
   - AccountPackBar: account a sinistra, Aa e bustina a destra (scelta della materia)
   - AccountBar: account a sinistra, Aa a destra
   - SearchBar: Aa · ricerca degli autori, bloccata · bustina (versione consigliata)
   relative: sul telefono il menu di «Aa» prende la larghezza della barra.
   ===================================================================== */

type Packs = { packs: HomePacks; trialActive: boolean };
type Account = { showAdminLink?: boolean };

/** Come il tasto «Aa» e la lente */
const ACCOUNT_SIZE = 48;
/** Alta come la bustina anche dove non c'è: il titolo sta alla stessa altezza in tutte le pagine */
const BAR = "relative z-20 flex min-h-[61px] items-center justify-between gap-3";

export function AccountPackBar({ showAdminLink, packs, trialActive }: Account & Packs) {
  return (
    <div className={BAR}>
      <MeAvatar showAdminLink={showAdminLink} size={ACCOUNT_SIZE} />
      <div className="flex items-center gap-2 md:gap-3">
        <AaButton />
        <PackButton packs={packs} trialActive={trialActive} />
      </div>
    </div>
  );
}

export function AccountBar({ showAdminLink }: Account) {
  return (
    <div className={BAR}>
      <MeAvatar showAdminLink={showAdminLink} size={ACCOUNT_SIZE} />
      <AaButton />
    </div>
  );
}

export function SearchBar({ packs, trialActive }: Packs) {
  return (
    <div className={`${BAR} md:gap-6`}>
      <AaButton menu="left" />
      {/* Sul telefono la lente sta accanto alla bustina, come la campanella nella Home */}
      <div className="flex items-center gap-2 md:flex-1 md:gap-6">
        <AuthorSearch className="md:flex-1" />
        <PackButton packs={packs} trialActive={trialActive} />
      </div>
    </div>
  );
}
