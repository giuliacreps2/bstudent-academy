import type { ReactNode } from "react";
import { PackButton } from "@/components/home/PackButton";
import { JournalShell } from "@/components/journal/JournalShell";
import { MeAvatar } from "@/components/navigation/MeAvatar";
import { TopBar } from "@/components/navigation/TopBar";
import { isAdmin, requireUser } from "@/lib/api-server";
import { getHomeData } from "@/lib/home-server";

// Pagine con la barra in alto e senza barra laterale: per ora solo /my/version/video
export default async function BarLayout({ children }: { children: ReactNode }) {
  const user = await requireUser();
  const { packs, trialActive } = await getHomeData(user);
  return (
    <JournalShell
      nav={false}
      bar={
        <TopBar menu="drawer">
          <PackButton packs={packs} trialActive={trialActive} />
          <MeAvatar showAdminLink={isAdmin(user)} size={48} menu="right" />
        </TopBar>
      }
    >
      {children}
    </JournalShell>
  );
}
