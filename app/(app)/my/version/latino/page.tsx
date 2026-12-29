import { SearchBar } from "@/components/navigation/PageBar";
import { PackIntro } from "@/components/version/PackIntro";
import { VersionChoice } from "@/components/version/VersionChoice";
import { requireUser } from "@/lib/api-server";
import { MONTH_NAMES, monthIndex, todayIso } from "@/lib/dates";
import { getHomeData } from "@/lib/home-server";
import { ALTERNATIVE_VERSIONS, RECOMMENDED_VERSION } from "@/lib/mvp/version";

// Versione consigliata. Si arriva dalla scelta della materia (/my/version).
// Al primo accesso o in prova si apre sopra la finestra delle bustine. In sviluppo ?stato= come nella Home (lib/mvp/homeStates)
export default async function LatinVersionPage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const { stato } = await searchParams;
  // Le bustine sono le stesse della Home
  const { packs, trialActive, packIntro, notices } = await getHomeData(await requireUser(), stato);
  const month = MONTH_NAMES[monthIndex(todayIso())].toLowerCase();
  return (
    <>
      <VersionChoice
        bar={<SearchBar packs={packs} trialActive={trialActive} />}
        month={month}
        recommended={RECOMMENDED_VERSION}
        alternatives={ALTERNATIVE_VERSIONS}
      />
      {packIntro && <PackIntro userId={notices.userId} />}
    </>
  );
}
