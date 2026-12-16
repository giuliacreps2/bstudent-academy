/* Washi tape: solo decorazione (aria-hidden). La posizione la dà chi lo usa con className. */

export function Washi({ className = "", tone = "lavender" }: { className?: string; tone?: "lavender" | "mint" }) {
  return (
    <span
      aria-hidden="true"
      className={`j-washi pointer-events-none absolute block h-7 w-28 rounded-[2px] ${className}`}
      style={tone === "mint" ? { backgroundColor: "var(--j-greek)" } : undefined}
    />
  );
}
