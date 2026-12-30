import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { AaButton } from "@/components/flow/AaButton";
import { JournalShell } from "@/components/journal/JournalShell";
import { TopBar } from "@/components/navigation/TopBar";
import { requireUser } from "@/lib/api-server";
import { FLOW_ROUTES } from "@/lib/mvp/versionFlow";
import { NAV_COOKIE, NAV_OPEN } from "@/lib/navPreference";

// Pagine con in alto la freccia indietro, «BStudent» e «Aa»: per ora /my/version/regola. Barra in alto e barra laterale lasciano
// lo stesso posto che in Home, vuoto, così passando da una pagina all'altra il centro non si sposta.
export default async function FocusLayout({ children }: { children: ReactNode }) {
  await requireUser();
  // TODO: quando ci si arriva anche da Ripassa, la freccia torna lì
  const navOpen = (await cookies()).get(NAV_COOKIE)?.value === NAV_OPEN;
  return (
    <JournalShell nav="space" navOpen={navOpen} bar={
        <TopBar menu="back" backHref={FLOW_ROUTES.choice}>
          <AaButton tone="bar" />
        </TopBar>
      }>
      {children}
    </JournalShell>
  );
}
