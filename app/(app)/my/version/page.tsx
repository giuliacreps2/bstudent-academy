import { AccountPackBar } from "@/components/navigation/PageBar";
import { SubjectChoice } from "@/components/version/SubjectChoice";
import { isAdmin, requireUser } from "@/lib/api-server";
import { getHomeData } from "@/lib/home-server";

// Versione: prima si sceglie la materia
export default async function VersionPage() {
  const user = await requireUser();
  const { packs, trialActive } = await getHomeData(user);
  return (
    <div className="-mt-4 flex flex-col gap-4 md:mt-0 md:gap-6">
      <AccountPackBar showAdminLink={isAdmin(user)} packs={packs} trialActive={trialActive} />
      <SubjectChoice />
    </div>
  );
}
