import type { ReactNode } from "react";
import StudentScene from "@/components/theme/StudentScene";
import { requireUser } from "@/lib/api-server";

// Missione in corso: pagina a tutto schermo, senza menu laterale, per concentrarsi sulla lettura e
// sull'esercizio. Sfondo scelto dallo studente; il testo da leggere sta sul foglio chiaro (.bs-sheet).
// Le preferenze di Accessibilità valgono già dal layout root.
export default async function PlayLayout({ children }: { children: ReactNode }) {
  await requireUser();
  return <StudentScene>{children}</StudentScene>;
}
