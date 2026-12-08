import type { ComponentType, SVGProps } from "react";

// Immagine quadrata delle card (argomento, missione, Palestra, Corsi): un'icona grande su carta incassata.
// Quando ci saranno le immagini vere (copertine o icone illustrate) basta passare imageUrl.
export function IconTile({
  icon: Icon,
  imageUrl,
  size = "md",
  className = "",
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  imageUrl?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const box = { sm: "size-12 rounded-row", md: "size-16 rounded-control", lg: "size-20 rounded-paper" }[size];
  const glyph = { sm: "size-6", md: "size-8", lg: "size-10" }[size];

  if (imageUrl) {
    // eslint-disable-next-line @next/next/no-img-element -- immagini del catalogo, dimensioni libere
    return <img src={imageUrl} alt="" aria-hidden="true" className={`${box} shrink-0 object-cover ${className}`} />;
  }

  return (
    <span
      aria-hidden="true"
      className={`${box} flex shrink-0 items-center justify-center bg-paper-sunk text-accent ${className}`}
    >
      <Icon className={glyph} strokeWidth={2} />
    </span>
  );
}
