import type { ReactNode } from "react";
import { JournalShell } from "@/components/journal/JournalShell";
import { requireUser } from "@/lib/api-server";

// Svolgimento in corso: pagina a tutto schermo, senza navigazione, per concentrarsi sulla lettura e
// sull'esercizio. Guscio del kit «Journal» (fondo notte); il testo da leggere sta sul foglio chiaro.
// Le preferenze di Accessibilità valgono già dal layout root.
export default async function PlayLayout({ children }: { children: ReactNode }) {
  await requireUser();
  return <JournalShell nav={false}>{children}</JournalShell>;
}
