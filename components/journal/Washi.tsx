/* Washi tape: solo decorazione (aria-hidden). La posizione la dà chi lo usa con className. */

const SIZE = { sm: "h-4 w-12", md: "h-7 w-28", lg: "h-8 w-32" } as const;

export function Washi({
  className = "",
  size = "md",
  tone = "lavender",
}: {
  className?: string;
  size?: keyof typeof SIZE;
  tone?: "lavender" | "mint";
}) {
  return (
    <span
      aria-hidden="true"
      className={`j-washi pointer-events-none absolute block rounded-[2px] ${SIZE[size]} ${className}`}
      style={tone === "mint" ? { backgroundColor: "var(--j-greek)" } : undefined}
    />
  );
}
