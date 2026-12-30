"use client";

import { usePathname } from "next/navigation";
import { AaButton } from "@/components/flow/AaButton";
import { TopBar } from "@/components/navigation/TopBar";
import { NotesButton } from "@/components/version/GradeToNotes";
import { CORRECTION_SEEN, FLOW_ROUTES as R } from "@/lib/mvp/versionFlow";

/** Dove porta la freccia; dalle altre pagine alla scelta delle versioni */
const BACK: Record<string, string> = {
  // Per arrivare al voto gli errori li ha aperti tutti: li ritrova aperti
  [R.grade]: CORRECTION_SEEN,
  [R.grid]: R.grade,
};

/** La barra di app/(focus): freccia, «BStudent» e «Aa»; nel voto anche Appunti, dove va a finire il voto */
export function FocusBar() {
  const pathname = usePathname();
  return (
    <TopBar menu="back" backHref={BACK[pathname] ?? R.choice}>
      {pathname === R.grade && <NotesButton />}
      <AaButton tone="bar" />
    </TopBar>
  );
}
