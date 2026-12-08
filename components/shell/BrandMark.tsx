"use client";

import { useId, type SVGProps } from "react";

// Segno di BStudent per la voce Home (al posto della casetta), sul telefono e nella striscia a sinistra.
// TODO: segnaposto. Il favicon di BStudent non c'è ancora (app/favicon.ico è quello di default di Next):
// quando arriva, sostituire questo disegno con l'immagine del favicon, stessa misura.
export function BrandMark(props: SVGProps<SVGSVGElement>) {
  const gradient = useId();
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--viola-500)" />
          <stop offset="100%" stopColor="var(--lampone-600)" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6" fill={`url(#${gradient})`} />
      <text
        x="12"
        y="17"
        textAnchor="middle"
        fontFamily="var(--font-display, Montserrat, sans-serif)"
        fontSize="15"
        fontWeight="800"
        fill="#ffffff"
      >
        B
      </text>
    </svg>
  );
}
