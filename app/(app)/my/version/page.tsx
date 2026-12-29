import { cookies } from "next/headers";
import { AaButton } from "@/components/flow/AaButton";
import { PackButton } from "@/components/home/PackButton";
import { TopBar } from "@/components/navigation/TopBar";
import { AuthorSearch } from "@/components/version/AuthorSearch";
import { PackIntro } from "@/components/version/PackIntro";
import { VersionChoice } from "@/components/version/VersionChoice";
import { requireUser } from "@/lib/api-server";
import { MONTH_NAMES, monthIndex, todayIso } from "@/lib/dates";
import { getHomeData } from "@/lib/home-server";
import { VERSION_SUBJECTS } from "@/lib/mvp/version";
import { NAV_COOKIE, NAV_OPEN } from "@/lib/navPreference";

// Versione: le materie, la consigliata e altre tre da scegliere.
// Al primo accesso o in prova si apre sopra la finestra delle bustine. In sviluppo ?stato= come nella Home (lib/mvp/homeStates)
export default async function VersionPage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const { stato } = await searchParams;
  // Le bustine sono le stesse della Home
  const { packs, trialActive, packIntro, notices } = await getHomeData(await requireUser(), stato);
  const month = MONTH_NAMES[monthIndex(todayIso())].toLowerCase();
  const navOpen = (await cookies()).get(NAV_COOKIE)?.value === NAV_OPEN;
  return (
    <>
      <TopBar menu="sidebar" navOpen={navOpen} search={<AuthorSearch className="lg:w-full" />}>
        <AaButton tone="bar" />
        <PackButton packs={packs} trialActive={trialActive} />
      </TopBar>
      <VersionChoice month={month} subjects={VERSION_SUBJECTS} />
      {packIntro && <PackIntro userId={notices.userId} />}
    </>
  );
}
