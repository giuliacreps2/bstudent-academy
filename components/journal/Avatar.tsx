/* =====================================================================
   Il tondino con la foto dello studente (Home, barra «Io», zaino; mockup del 27/12/2026).
   Finché non c'è la foto vera si vede l'emoji di esempio dei mockup (AVATAR_PLACEHOLDER):
   un valore solo, facile da cambiare. Bordo bianco sul fondo lavanda.
   ===================================================================== */

/** Emoji al posto della foto, come nei mockup. TODO: foto o avatar scelto dallo studente */
export const AVATAR_PLACEHOLDER = "👧";

export function Avatar({
  src,
  size = 60,
  border = true,
  initial,
  className = "",
}: {
  /** Foto dello studente, se c'è */
  src?: string | null;
  /** Diametro in px */
  size?: number;
  /** Nome: senza foto mostra l'iniziale al posto dell'emoji (barra di navigazione) */
  initial?: string;
  /** Bordo bianco (Home); senza nella barra e nello zaino */
  border?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-j-lavender leading-none ${
        border ? "border-[3px] border-white" : ""
      } ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.62) }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- foto caricata dallo studente
        <img src={src} alt="" className="size-full object-cover" />
      ) : initial ? (
        <span className="text-[0.8em] font-extrabold text-j-ink">{initial.charAt(0).toUpperCase()}</span>
      ) : (
        <span className="translate-y-[6%]">{AVATAR_PLACEHOLDER}</span>
      )}
    </span>
  );
}
