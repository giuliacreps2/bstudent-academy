import type { ReactNode } from "react";

/* =====================================================================
   Foglio grande (tavola 02 e regola 10): sempre chiaro, testo in inchiostro.
   - lined: pagina di quaderno a righe (28px) con il margine rosso;
   - photocopy: fotocopia liscia per i testi da leggere;
   - protocol: foglio protocollo a righe alte (36px) per scrivere la traduzione.
   Dentro vale la carta: primario notte, focus notte (.j-on-paper).
   ===================================================================== */

export type SheetVariant = "lined" | "photocopy" | "protocol";

const VARIANT: Record<SheetVariant, string> = {
  lined: "j-lines bg-j-paper pl-10 pr-5 py-6 md:pl-12 md:pr-8",
  photocopy: "bg-j-photocopy px-5 py-6 md:px-8 md:py-8",
  protocol: "j-protocol bg-j-photocopy pl-12 pr-5 py-6 md:pl-14 md:pr-8",
};

export function Sheet({
  variant = "lined",
  as: Tag = "div",
  labelledBy,
  className = "",
  children,
}: {
  variant?: SheetVariant;
  as?: "div" | "section" | "article" | "main" | "aside" | "li";
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      aria-labelledby={labelledBy}
      className={`j-on-paper relative rounded-j-sheet text-j-ink shadow-j-paper ${VARIANT[variant]} ${className}`}
    >
      {children}
    </Tag>
  );
}
