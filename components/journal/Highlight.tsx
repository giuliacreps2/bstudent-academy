import type { ReactNode } from "react";
import { highlightColor } from "@/components/journal/subject";

/* Evidenziatore (regola 4): colore della materia; giallo per le materie senza colore o per chi lo sceglie.
   Testo sempre in inchiostro (≥ 9:1 su tutti i colori). */

export function Highlight({ subject, yellow = false, children }: { subject?: string | null; yellow?: boolean; children: ReactNode }) {
  return (
    <mark
      className="rounded-[6px] px-1.5 py-0.5 text-j-ink [box-decoration-break:clone]"
      style={{ background: yellow ? "var(--j-highlight)" : highlightColor(subject) }}
    >
      {children}
    </mark>
  );
}
