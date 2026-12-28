"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { BackpackDialog } from "@/components/journal/JournalBackpack";
import { BottomNav } from "@/components/navigation/BottomNav";
import { SideNav } from "@/components/navigation/SideNav";
import { StudyPanel } from "@/components/navigation/StudyPanel";
import { isTrialActive } from "@/lib/mvp/trial";

/* =====================================================================
   Navigazione dell'area studente, uguale in tutta l'app (la monta JournalShell).
   Telefono: barra in basso. Da 768px: barra laterale che si apre e si riduce.
   Le voci stanno in navItems.ts.
   ===================================================================== */

export function AppNav({
  firstName,
  showAdminLink = false,
  initialOpen = false,
}: {
  firstName: string;
  /** «Admin» nella lista «Io» */
  showAdminLink?: boolean;
  /** Barra laterale aperta all'arrivo (cookie NAV_COOKIE) */
  initialOpen?: boolean;
}) {
  const pathname = usePathname();
  // Prova non attivata: le voci di «Studia» si vedono ma non si aprono
  const studyLocked = !isTrialActive(useSearchParams().get("stato"));
  const [panel, setPanel] = useState<"study" | "backpack" | null>(null);
  const close = () => setPanel(null);

  return (
    <>
      <SideNav pathname={pathname} studyLocked={studyLocked} firstName={firstName} showAdminLink={showAdminLink} initialOpen={initialOpen} />
      <BottomNav
        pathname={pathname}
        studyOpen={panel === "study"}
        backpackOpen={panel === "backpack"}
        onOpenStudy={() => setPanel("study")}
        onOpenBackpack={() => setPanel("backpack")}
      />
      <StudyPanel open={panel === "study"} onClose={close} pathname={pathname} locked={studyLocked} />
      <BackpackDialog open={panel === "backpack"} onClose={close} firstName={firstName} />
    </>
  );
}
