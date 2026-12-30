import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronDown, Lock, Play } from "lucide-react";

/** Copertina quadrata della card sottile */
export const THIN_COVER = "size-[92px] shrink-0 rounded-j-control @min-[960px]:size-[104px]";

/** Card sottile, si tocca tutta: copertina piccola, titolo, testo sotto. Altre versioni e video consigliati.
    Con onClick si apre al suo posto (freccia in giù) invece di portare a un'altra pagina */
export function ThinCard({
  href,
  onClick,
  cover,
  title,
  text,
  video = false,
  children,
}: {
  /** Senza: chiusa, col lucchetto al posto della freccia */
  href?: string;
  onClick?: () => void;
  /** Con THIN_COVER */
  cover: ReactNode;
  title: string;
  text: string;
  /** Il triangolo del play al posto della freccia */
  video?: boolean;
  children?: ReactNode;
}) {
  const card = "flex items-center gap-3.5 rounded-j-note bg-j-note-solid p-2.5 pr-4";
  const content = (
    <>
      {/* flex-wrap: col testo grande («Aa»), se le parole non ci stanno accanto vanno sotto la copertina */}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3.5 gap-y-2">
        {cover}
        <div className="flex-[1_1_110px]">
          <h3 className="text-[17px] font-extrabold leading-snug">
            {onClick ? (
              // after: allarga il tocco a tutta la card
              <button
                type="button"
                aria-expanded={false}
                onClick={onClick}
                className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-j-note after:content-['']"
              >
                {title}
              </button>
            ) : (
              title
            )}
          </h3>
          <p className="text-[15px] leading-normal text-j-on-night-muted">{text}</p>
          {children}
        </div>
      </div>
      {onClick ? (
        <ChevronDown aria-hidden="true" size={22} strokeWidth={2.75} className="shrink-0" />
      ) : !href ? (
        <Lock aria-hidden="true" size={18} strokeWidth={2.5} className="shrink-0 text-j-on-night-muted" />
      ) : video ? (
        <Play aria-hidden="true" size={18} fill="currentColor" className="shrink-0" />
      ) : (
        <ArrowRight aria-hidden="true" size={20} strokeWidth={2.75} className="shrink-0" />
      )}
    </>
  );
  if (onClick) return <div className={`${card} relative transition-colors hover:bg-j-note-solid-hover motion-reduce:transition-none`}>{content}</div>;
  if (!href) return <div className={card}>{content}</div>;
  return (
    <Link href={href} className={`${card} transition-colors hover:bg-j-note-solid-hover motion-reduce:transition-none`}>
      {content}
    </Link>
  );
}
