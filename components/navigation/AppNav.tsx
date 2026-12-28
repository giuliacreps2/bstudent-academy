"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { BackpackDialog } from "@/components/journal/JournalBackpack";
import { BottomNav } from "@/components/navigation/BottomNav";
import { SideNav } from "@/components/navigation/SideNav";
import { StudyPanel } from "@/components/navigation/StudyPanel";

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
  const [panel, setPanel] = useState<"study" | "backpack" | null>(null);
  const close = () => setPanel(null);

  return (
    <>
      <SideNav pathname={pathname} firstName={firstName} showAdminLink={showAdminLink} initialOpen={initialOpen} />
      <BottomNav
        pathname={pathname}
        studyOpen={panel === "study"}
        backpackOpen={panel === "backpack"}
        onOpenStudy={() => setPanel("study")}
        onOpenBackpack={() => setPanel("backpack")}
      />
      <StudyPanel open={panel === "study"} onClose={close} pathname={pathname} />
      <BackpackDialog open={panel === "backpack"} onClose={close} firstName={firstName} />
    </>
  );
}
