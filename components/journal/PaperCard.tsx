import Link from "next/link";
import type { ReactNode } from "react";
import { Tab, type TabTone } from "@/components/journal/Tab";

/* =====================================================================
   Card di quaderno (tavola 02): squircle 44, trama a scelta, etichetta da quaderno
   e cerchio-bottone notte in alto a destra. Tutta la card è un solo link: il link del
   titolo si allarga sulla card (after:inset-0) e il focus disegna il contorno sulla card.
   Studia è rosa, Palestra è azzurra.
   ===================================================================== */

export type PaperTexture = "lines" | "grid" | "dots" | "plain";
export type PaperTone = "studia" | "palestra" | "paper" | "lavender";

const TEXTURE: Record<PaperTexture, string> = {
  lines: "j-lines",
  grid: "j-grid",
  dots: "j-dots",
  plain: "",
};
const TONE: Record<PaperTone, string> = {
  studia: "bg-j-studia",
  palestra: "bg-j-palestra",
  paper: "bg-j-paper",
  lavender: "bg-[#ede6f8]",
};
const TAB_TONE: Record<PaperTone, TabTone> = {
  studia: "studia",
  palestra: "palestra",
  paper: "lavender",
  lavender: "lavender",
};

export function PaperCard({
  href,
  title,
  tab,
  tone = "studia",
  texture = "lines",
  emoji,
  headingLevel = 3,
  footer,
  className = "",
  children,
}: {
  /** Senza href la card non è un link (es. «Esercizi in arrivo») e non ha il cerchio */
  href?: string;
  title: string;
  /** Testo dell'etichetta, es. «Palestra» */
  tab?: string;
  tone?: PaperTone;
  texture?: PaperTexture;
  /** Emoji decorativa davanti al titolo (il titolo resta il nome) */
  emoji?: string;
  headingLevel?: 2 | 3 | 4;
  /** In fondo alla card, es. una ProgressBar */
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  const hasTexturePadding = texture === "lines" || texture === "grid";
  return (
    <article
      className={`j-card group relative ${tab ? "pt-4" : ""} ${href ? "hover:-translate-y-0.5" : ""} transition-transform motion-reduce:transition-none ${className}`}
    >
      {tab && <Tab label={tab} tone={TAB_TONE[tone]} />}
      <div
        className={`j-squircle j-card-surface j-on-paper flex h-full min-h-[180px] flex-col py-5 pr-3 text-j-ink shadow-j-paper sm:py-6 sm:pr-5 ${
          hasTexturePadding ? "pl-10 sm:pl-12" : "pl-5 sm:pl-6"
        } ${TONE[tone]} ${TEXTURE[texture]}`}
      >
        {href && (
          <span
            aria-hidden="true"
            className={`absolute right-3 flex size-11 items-center justify-center rounded-full bg-j-night text-[20px] text-j-on-night group-hover:bg-j-night-hover sm:right-5 sm:size-12 ${
              tab ? "top-8 sm:top-9" : "top-4 sm:top-5"
            }`}
          >
            →
          </span>
        )}
        <H className="pr-12 text-[18px] font-extrabold leading-[1.2] sm:pr-14 sm:text-[22px] sm:leading-[1.15]">
          {href ? (
            <Link
              href={href}
              className="j-card-main after:absolute after:inset-0 after:rounded-[var(--j-radius-card)] after:content-['']"
            >
              {emoji && <span aria-hidden="true">{emoji} </span>}
              {title}
            </Link>
          ) : (
            <>
              {emoji && <span aria-hidden="true">{emoji} </span>}
              {title}
            </>
          )}
        </H>
        {children && (
          <div className="mt-2 pr-10 text-[15px] leading-snug text-j-ink-muted">
            {children}
          </div>
        )}
        {footer && <div className="mt-auto pt-4">{footer}</div>}
      </div>
    </article>
  );
}
