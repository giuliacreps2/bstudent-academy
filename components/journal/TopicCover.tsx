import { Washi } from "@/components/journal/Washi";

/* =====================================================================
   Copertina di un argomento (tavola 03, regola 11): intera in 16:9, larga quanto la carta,
   leggermente inclinata, incollata con un solo pezzo di washi al centro che non copre il titolo.
   Senza immagine del corso si vede una copertina di carta con il titolo (finché il catalogo non le manda).
   Decorativa per gli screen reader quando il titolo è già scritto accanto (alt="").
   ===================================================================== */

export function TopicCover({
  title,
  imageUrl,
  alt = "",
  size = "md",
  tilt = true,
  className = "",
}: {
  title: string;
  imageUrl?: string | null;
  alt?: string;
  /** lg: la copertina grande della pagina dell'argomento */
  size?: "md" | "lg";
  tilt?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative pt-3 ${className}`}>
      <Washi className={`left-1/2 top-0 z-10 -translate-x-1/2 ${size === "lg" ? "h-8 w-32 -rotate-3" : "h-5 w-16 -rotate-3"}`} />
      <div
        className={`relative aspect-video w-full overflow-hidden bg-j-photocopy shadow-[0_8px_18px_rgba(23,17,45,0.22)] ${
          size === "lg" ? "rounded-[10px]" : "rounded-[6px]"
        } ${tilt ? "-rotate-[1.5deg]" : ""}`}
      >
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- copertine dal catalogo dei corsi
          <img src={imageUrl} alt={alt} className="absolute inset-0 size-full object-cover" />
        ) : (
          <span aria-hidden={alt ? undefined : true} role={alt ? "img" : undefined} aria-label={alt || undefined} className="j-lines absolute inset-0 flex items-end bg-j-photocopy p-[8%]">
            <span
              className={`block font-extrabold uppercase leading-[0.95] tracking-[-0.01em] text-j-ink ${
                size === "lg" ? "text-[clamp(26px,6vw,44px)]" : "text-[clamp(15px,4.2vw,22px)]"
              }`}
            >
              {title}
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
