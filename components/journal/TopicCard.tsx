import Link from "next/link";
import { TopicCover } from "@/components/journal/TopicCover";

/* Carta di un argomento (tavola 03, «stile Cerca di Spotify»): fondo nel colore chiaro della materia,
   senza bianco e senza sfumature; sopra la copertina col washi; sotto materia, titolo e tappe in inchiostro.
   Tutta la carta è un solo link. */

const TONE: Record<string, string> = {
  latino: "bg-j-latin",
  greco: "bg-j-greek",
  italiano: "bg-j-italian",
};

export function TopicCard({
  href,
  title,
  subject,
  meta,
  imageUrl,
  headingLevel = 3,
}: {
  href: string;
  title: string;
  /** «Latino»: dà il colore e l'etichetta */
  subject: string;
  /** Es. «5 tappe» */
  meta?: string;
  imageUrl?: string | null;
  headingLevel?: 2 | 3 | 4;
}) {
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <article className="j-card group relative h-full">
      <div
        className={`j-squircle j-card-surface j-on-paper flex h-full flex-col gap-3 p-4 pb-5 text-j-ink transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none sm:p-5 ${
          TONE[subject.toLowerCase()] ?? "bg-j-lavender"
        }`}
        style={{ borderRadius: "32px" }}
      >
        <TopicCover title={title} imageUrl={imageUrl} />
        <div className="flex flex-col gap-0.5 px-1">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">{subject}</p>
          <H className="text-[18px] font-extrabold leading-tight">
            <Link href={href} className="j-card-main after:absolute after:inset-0 after:content-['']">
              {title}
            </Link>
          </H>
          {meta && <p className="text-[14px] text-j-ink-muted">{meta}</p>}
        </div>
      </div>
    </article>
  );
}
