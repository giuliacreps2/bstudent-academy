import type { ReactNode } from "react";
import { COVER, type CoverColor, type PlacedSticker } from "@/lib/mvp/diario";

/* La copertina del diario (Diario 1, 8, 10 e computer): il dorso a sinistra, l'etichetta con il nome,
   gli sticker dove li ha attaccati. Le misure seguono la larghezza: 230 (Diario 1), 272 (Diario 10), 114 (Diario 8). */

export function DiaryCover({
  color,
  name,
  width = 230,
  stickers = [],
  children,
  className = "",
}: {
  color: CoverColor;
  name: string;
  width?: number;
  stickers?: PlacedSticker[];
  /** Al posto degli sticker fissi (Diario 10: sticker da toccare) */
  children?: ReactNode;
  className?: string;
}) {
  const height = Math.round((width * 310) / 230);
  const k = width / 230;
  const dark = "dark" in color && color.dark;
  return (
    <div
      className={`relative shrink-0 overflow-hidden ${className}`}
      style={{
        width,
        height,
        background: color.color,
        borderRadius: `${14 * k}px ${26 * k}px ${26 * k}px ${14 * k}px`,
        boxShadow: `0 16px 34px rgba(0,0,0,.4)${dark ? ", 0 0 0 1.5px rgba(255,255,255,.28)" : ""}`,
      }}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0" style={{ width: 22 * k, background: color.spine }} />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FBF8F1] text-center"
        style={{ width: width * 0.52 + 11 * k, padding: `${12 * k}px ${8 * k}px`, borderRadius: 12 * k, marginLeft: 11 * k }}
      >
        <p className="font-bold uppercase tracking-[0.1em] text-j-ink-muted" style={{ fontSize: Math.max(7, 12 * k) }}>
          {COVER.owner}
        </p>
        <p className="font-extrabold leading-tight text-j-ink" style={{ fontSize: 23 * k }}>
          {name || "…"}
        </p>
      </div>
      {children ??
        stickers.map((s) => (
          <span
            key={s.id}
            aria-hidden="true"
            className="j-sticker absolute -translate-x-1/2 -translate-y-1/2 leading-none"
            style={{ left: `${s.x}%`, top: `${s.y}%`, fontSize: (width * s.size) / 100 }}
          >
            {s.emoji}
          </span>
        ))}
    </div>
  );
}
