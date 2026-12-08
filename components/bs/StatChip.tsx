import type { ReactNode } from "react";

// Vite · Ritmo · XP sullo sfondo. emphasis per lo stato da notare (es. zero vite), senza rosso.
export function StatChip({
  children,
  emphasis = false,
  compact = false,
}: {
  children: ReactNode;
  emphasis?: boolean;
  /** Più piccolo, per la barra in alto del telefono */
  compact?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border font-bold text-on-scene ${compact ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-sm"} ${
        emphasis ? "border-on-scene border-2" : "border-on-scene/40"
      }`}
    >
      {children}
    </span>
  );
}
