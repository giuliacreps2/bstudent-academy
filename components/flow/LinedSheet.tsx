import type { ReactNode } from "react";

/* =====================================================================
   Foglio bianco a righe col margine rosso: il testo latino e quello che scrive lo studente (Giulia, 29/12/2026).
   Righe ogni 40px: tutto quello che c'è dentro è alto un multiplo di 40 e il testo usa LINE, così sta sempre sulle righe.
   Gli «!» servono con «Aa»: la spaziatura larga cambierebbe l'interlinea.
   ===================================================================== */

export const LINE = "text-[18px] leading-[40px]! mb-0!";
/** Etichetta alta una riga */
export const LINE_LABEL = "text-[12px] font-extrabold uppercase tracking-[0.1em] leading-[40px]! mb-0! text-j-ink-muted";
/** Il numero della frase, nel margine */
export const LINE_NUMBER = "w-10 shrink-0 text-center text-[14px] font-extrabold leading-[40px]! text-j-ink-muted";

export function LinedSheet({ children, className = "", as: Tag = "section" }: { children: ReactNode; className?: string; as?: "div" | "section" }) {
  return (
    <Tag
      className={`j-on-paper rounded-j-tag bg-[#fff] pb-10 text-j-ink shadow-j-paper [background-image:linear-gradient(to_right,transparent_39px,var(--j-margin)_39px_41px,transparent_41px),repeating-linear-gradient(transparent_0_39px,var(--j-rule)_39px_40px)] [background-position:0_0,0_-8px] ${className}`}
    >
      {children}
    </Tag>
  );
}
