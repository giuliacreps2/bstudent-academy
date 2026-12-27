import type { Metadata } from "next";
import type { ReactNode } from "react";

// Le pagine del genitore (mockup/genitore, flussi 11, 13, 14): tema bianco, senza la barra dello studente.
// Per ora sono pagine di esempio: non serve l'account (il genitore non ha ancora un login suo, TODO backend).
export const metadata: Metadata = { title: "BStudent · Genitori", robots: { index: false } };

export default function ParentLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-white">{children}</div>;
}
