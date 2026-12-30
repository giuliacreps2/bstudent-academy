"use client";

import { useId, type CSSProperties } from "react";

/* =====================================================================
   La bustina degli sticker (mockup Diario, Versione 6b, Serie 6, Studia 11; 27/12/2026).
   Olografica, con il riflesso che scorre, i bordi zigrinati, il «?» e la scritta BStudent.
   Due pezzi: il corpo e la striscia in alto, che si strappa (Diario 3). Per l'animazione
   dello strappo chi la usa passa una classe a `top`.
   - palette: holo (viola e giallo, quella dei mockup Diario) o mint (verde e azzurro, Serie) o coral (rosa e arancio, Home);
   - fill: bustina a step (Versione 6b, «1 versione su 3»): sotto la bustina grigia, sopra
     solo la parte colorata dal basso; 1 = tutta colorata;
   - fillFrom: all'arrivo il colore sale da qui fino a fill, e poi ogni volta che fill cambia (/my/version/adesso).
   ===================================================================== */

const PALETTES = {
  holo: ["#7B3FF2", "#B07CFF", "#FFE45C", "#C78BFF", "#8A4DF5", "#FFD93B", "#9A5CFF"],
  coral: ["#FF5CA8", "#FFB45C", "#FF8AC4", "#FF7A5C", "#FFC27A", "#FF6FB5", "#FF8A5C"],
  mint: ["#12C98B", "#7CF0C4", "#4CC9FF", "#8DF5D0", "#23B5F5", "#5CF2B0", "#2FA8FF"],
} as const;

export type BustinaPalette = keyof typeof PALETTES;

const BODY = `M10 61 L230 61 L230 330 ${Array.from({ length: 44 }, (_, i) => {
  const x = 225 - i * 5;
  return `L${x}.0 ${i % 2 === 0 ? 337 : 330}`;
}).join(" ")} Z`;

const TOP = `M10 14 ${Array.from({ length: 44 }, (_, i) => {
  const x = 15 + i * 5;
  return `L${x}.0 ${i % 2 === 0 ? 7 : 14}`;
}).join(" ")} L230 62 L10 62 Z`;

const RIBS = Array.from({ length: 27 }, (_, i) => 16 + i * 8);

function Art({ id, palette, top = "", body = "" }: { id: string; palette: BustinaPalette; top?: string; body?: string }) {
  const colors = PALETTES[palette];
  return (
    <>
      <defs>
        <linearGradient id={`${id}a`} gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="240" y2="335">
          {colors.map((c, i) => (
            <stop key={i} offset={(i / (colors.length - 1)).toFixed(2)} stopColor={c} />
          ))}
        </linearGradient>
        <linearGradient id={`${id}b`} gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="200" y2="180" spreadMethod="repeat">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.3" stopColor={colors[2]} stopOpacity="0.25" />
          <stop offset="0.42" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="0.72" stopColor={colors[4]} stopOpacity="0.25" />
          <stop offset="0.85" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <path d={BODY} />
        </clipPath>
        <clipPath id={`${id}d`}>
          <path d={TOP} />
        </clipPath>
      </defs>
      <g className={body}>
        <g clipPath={`url(#${id}c)`}>
          <rect x="-240" y="0" width="720" height="344" fill={`url(#${id}a)`} />
          <rect className="j-shine" x="-440" y="0" width="1120" height="344" fill={`url(#${id}b)`} />
        </g>
        {RIBS.map((x) => (
          <rect key={x} x={x} y="302" width="3" height="22" rx="1.5" fill="#fff" opacity=".5" />
        ))}
        <text
          x="120"
          y="222"
          textAnchor="middle"
          fontWeight="800"
          fontSize="130"
          fill="#fff"
          stroke="#fff"
          strokeWidth="16"
          strokeLinejoin="round"
          transform="rotate(-6 120 180)"
        >
          ?
        </text>
        <text x="120" y="222" textAnchor="middle" fontWeight="800" fontSize="130" fill="#17112D" transform="rotate(-6 120 180)">
          ?
        </text>
        <text x="120" y="280" textAnchor="middle" fontWeight="800" fontSize="21" fill="#17112D">
          BStudent
        </text>
      </g>
      <g className={top}>
        <g clipPath={`url(#${id}d)`}>
          <rect x="-240" y="0" width="720" height="344" fill={`url(#${id}a)`} />
          <rect className="j-shine" x="-440" y="0" width="1120" height="344" fill={`url(#${id}b)`} />
        </g>
        {RIBS.map((x) => (
          <rect key={x} x={x} y="20" width="3" height="22" rx="1.5" fill="#fff" opacity=".5" />
        ))}
        <path d="M10 48 H230" stroke="#2A2140" strokeWidth="2" strokeDasharray="7 6" opacity=".6" />
      </g>
    </>
  );
}

export function Bustina({
  width = 48,
  palette = "holo",
  fill = 1,
  fillFrom,
  fillDelay = 0,
  label,
  top,
  body,
  className = "",
}: {
  width?: number;
  palette?: BustinaPalette;
  /** Da 0 a 1: quanta bustina è colorata, dal basso. Sotto 1 il resto è grigio */
  fill?: number;
  /** Da 0 a 1: quanto era colorata prima. Il colore sale da qui a fill; senza, è già ferma */
  fillFrom?: number;
  /** Dopo quanti millisecondi comincia a salire */
  fillDelay?: number;
  /** Nome accessibile; senza è decorativa */
  label?: string;
  /** Classi per la striscia in alto e per il corpo (animazioni del Diario) */
  top?: string;
  body?: string;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const height = Math.round((width * 344) / 240);
  const a11y = label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const };
  const svg = (key: string, p: BustinaPalette) => (
    <svg viewBox="0 0 240 344" width={width} height={height} className="block overflow-visible" style={{ fontFamily: "inherit" }}>
      <Art id={`${id}${key}`} palette={p} top={top} body={body} />
    </svg>
  );
  const cut = (part: number) => `${Math.round((1 - part) * 100)}%`;
  if (fill >= 1 && fillFrom === undefined)
    return (
      <span {...a11y} className={`relative block shrink-0 ${className}`} style={{ width, height }}>
        {svg("f", palette)}
      </span>
    );
  return (
    <span {...a11y} className={`relative block shrink-0 ${className}`} style={{ width, height }}>
      <span className="block opacity-55 [filter:grayscale(1)_brightness(.6)]">{svg("g", palette)}</span>
      <span
        className={`absolute inset-0 ${fillFrom === undefined ? "" : "transition-[clip-path] duration-900 ease-in-out motion-safe:starting:[clip-path:inset(var(--from)_0_0_0)]! motion-reduce:transition-none"}`}
        style={
          {
            clipPath: `inset(${cut(fill)} 0 0 0)`,
            ...(fillFrom !== undefined && { "--from": cut(fillFrom), transitionDelay: `${fillDelay}ms` }),
          } as CSSProperties
        }
      >
        {svg("f", palette)}
      </span>
    </span>
  );
}
