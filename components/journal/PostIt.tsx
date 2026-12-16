import type { ReactNode } from "react";
import { Washi } from "@/components/journal/Washi";

/* Post-it giallo (tavola 02): solo per le cose importanti (urgenze, ripasso, capitoli).
   Al massimo uno grande per schermata. Dentro vale la carta: primario notte. */

export function PostIt({
  label,
  washi = true,
  tilt = true,
  size = "lg",
  as: Tag = "section",
  labelledBy,
  className = "",
  children,
}: {
  /** Etichetta in maiuscolo, es. «📌 Domani · compito in classe» */
  label?: ReactNode;
  washi?: boolean;
  /** Leggermente ruotato */
  tilt?: boolean;
  /** lg: il post-it grande della schermata; sm: i piccoli (ripasso, capitolo) */
  size?: "lg" | "sm";
  as?: "section" | "div" | "article" | "aside";
  labelledBy?: string;
  className?: string;
  children?: ReactNode;
}) {
  const pad = size === "lg" ? "px-6 pb-6 pt-7 md:px-8" : "px-5 pb-4 pt-5";
  return (
    <Tag aria-labelledby={labelledBy} className={`relative ${washi ? "pt-3" : ""} ${className}`}>
      {washi && <Washi className="left-1/2 top-0 z-10 -translate-x-1/2 -rotate-2" />}
      <div
        className={`j-on-paper rounded-[6px_6px_22px_6px] bg-j-postit text-j-ink shadow-j-postit ${pad} ${
          tilt ? (size === "lg" ? "-rotate-[1.2deg]" : "rotate-[0.8deg]") : ""
        }`}
      >
        {label && <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink">{label}</p>}
        {children}
      </div>
    </Tag>
  );
}
