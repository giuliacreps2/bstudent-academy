import Link from "next/link";

/* =====================================================================
   Card di un video (tavola 03, regola 12): 16:9 con la professoressa a mezzo busto,
   etichetta bianca con il titolo e bottone ▶ bianco; sotto titolo e durata.
   Le figure vengono dalle immagini di riferimento di Giulia: non se ne generano di nuove.
   ===================================================================== */

export function VideoCard({
  href,
  title,
  label,
  meta,
  imageUrl,
  headingLevel,
}: {
  href: string;
  title: string;
  /** Testo dell'etichetta bianca (di solito il titolo breve); senza, si usa il titolo */
  label?: string;
  /** Es. «Latino · 2 min» */
  meta?: string;
  /** Fotogramma; senza, un fondo tono su tono con 🎬 (in attesa delle immagini dal catalogo) */
  imageUrl?: string;
  /** Se il titolo sotto deve essere un titolo di sezione */
  headingLevel?: 3 | 4;
}) {
  const Title = headingLevel ? (`h${headingLevel}` as "h3" | "h4") : "span";
  return (
    <Link href={href} className="group flex flex-col gap-3 rounded-[22px]">
      <span className="relative block aspect-video w-full overflow-hidden rounded-[22px] bg-j-note-solid">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- fotogrammi di riferimento, poi dal catalogo
          <img
            src={imageUrl}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-[40px]">
            🎬
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-64px)] truncate rounded-j-tag bg-j-photocopy px-2.5 py-1 text-[13px] font-bold text-j-ink"
        >
          {label ?? title}
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 flex size-11 items-center justify-center rounded-full bg-j-photocopy text-j-ink shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
        >
          <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        </span>
      </span>
      <span className="flex flex-col gap-0.5">
        <Title className="text-[17px] font-bold leading-snug text-j-on-night group-hover:underline">{title}</Title>
        {meta && <span className="text-[14px] text-j-on-night-muted">{meta}</span>}
      </span>
    </Link>
  );
}
