"use client";

import { useNavOpen } from "@/hooks/useNavOpen";

/** Il posto della barra laterale, senza la barra: non si vede, dice a JournalShell se era aperta o ridotta */
export function NavSpace({ initialOpen }: { initialOpen: boolean }) {
  return <div hidden data-open={useNavOpen(initialOpen)} className="peer/nav" />;
}
