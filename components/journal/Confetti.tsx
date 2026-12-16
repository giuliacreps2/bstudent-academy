"use client";

import { useEffect, useState } from "react";

/* =====================================================================
   Festa (regola 16): coriandoli di carta nei colori della palette, circa 1,5 secondi.
   Partono solo da prop (fire cambia → nuova festa): si usano quando lo studente completa
   una skill o tutte le skill, non alla fine di un argomento né di una versione.
   Con prefers-reduced-motion non si vedono (.j-confetti). aria-hidden.
   ===================================================================== */

const COLORS = ["var(--j-postit)", "var(--j-lavender)", "var(--j-latin)", "var(--j-greek)", "var(--j-italian)", "var(--j-warm-white)"];

type Piece = { left: number; delay: number; drift: number; spin: number; w: number; h: number; color: string };

function makePieces(count: number): Piece[] {
  return Array.from({ length: count }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.35,
    drift: (Math.random() - 0.5) * 160,
    spin: 360 + Math.random() * 540,
    w: 6 + Math.random() * 6,
    h: 8 + Math.random() * 8,
    color: COLORS[i % COLORS.length],
  }));
}

export function Confetti({ fire, count = 48 }: { fire: number | boolean; count?: number }) {
  const [pieces, setPieces] = useState<Piece[] | null>(null);

  useEffect(() => {
    if (!fire) return;
    // Nuova festa a ogni cambio di fire; i pezzi nascono nel browser (niente differenze con il server)
    const start = setTimeout(() => setPieces(makePieces(count)), 0);
    const end = setTimeout(() => setPieces(null), 1900);
    return () => {
      clearTimeout(start);
      clearTimeout(end);
    };
  }, [fire, count]);

  if (!pieces) return null;
  return (
    <div aria-hidden="true" className="j-confetti pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="j-confetti-piece absolute top-0 block rounded-[2px]"
          style={
            {
              left: `${p.left}%`,
              width: p.w,
              height: p.h,
              background: p.color,
              animationDelay: `${p.delay}s`,
              "--j-drift": `${p.drift}px`,
              "--j-spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
