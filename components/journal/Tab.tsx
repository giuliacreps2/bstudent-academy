/* Etichetta da quaderno (tavola 02): la linguetta sopra le card di Studia e Palestra. Decorativa: il nome
   della card lo porta il titolo (o un sr-only), quindi è aria-hidden. */

export type TabTone = "studia" | "palestra" | "lavender" | "latin" | "greek";

const TONE: Record<TabTone, string> = {
  studia: "bg-j-italian",
  palestra: "bg-j-latin",
  lavender: "bg-j-lavender",
  latin: "bg-j-latin",
  greek: "bg-j-greek",
};

export function Tab({ label, tone = "studia", className = "" }: { label: string; tone?: TabTone; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute left-6 top-0 z-10 rounded-t-[10px] px-3 pb-1 pt-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink sm:left-8 ${TONE[tone]} ${className}`}
    >
      {label}
    </span>
  );
}
