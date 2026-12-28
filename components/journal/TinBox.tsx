import { useId, type ReactNode } from "react";

/* =====================================================================
   La scatola di latta delle figurine (disegno di Giulia, public/scatola-latta.svg, 28/12/2026).
   Due strati, coperchio dietro e corpo davanti: i children stanno in mezzo, così spuntano dalla scatola.
   Solo decorazione. I children sono in pixel, su una scatola larga TIN_WIDTH.
   ===================================================================== */

export const TIN_WIDTH = 132;
const TIN_HEIGHT = 110;

export function TinBox({ children }: { children?: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const layer = { viewBox: "0 0 240 200", width: TIN_WIDTH, height: TIN_HEIGHT, className: "absolute inset-0" };
  const metal = `url(#${id}m)`;
  return (
    <span
      aria-hidden="true"
      className="relative block shrink-0 [filter:drop-shadow(0_8px_12px_rgba(0,0,0,0.35))]"
      style={{ width: TIN_WIDTH, height: TIN_HEIGHT }}
    >
      <svg {...layer}>
        <defs>
          <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8E93A8" />
            <stop offset=".12" stopColor="#EEF0F6" />
            <stop offset=".3" stopColor="#BFC4D4" />
            <stop offset=".62" stopColor="#F7F8FB" />
            <stop offset=".85" stopColor="#B3B8CA" />
            <stop offset="1" stopColor="#7F849A" />
          </linearGradient>
          <linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#A9AEC1" />
            <stop offset="1" stopColor="#5F6379" />
          </linearGradient>
          <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#E9487F" />
            <stop offset=".3" stopColor="#FF8FB6" />
            <stop offset=".6" stopColor="#FFB07A" />
            <stop offset="1" stopColor="#EC6A52" />
          </linearGradient>
        </defs>
        <path d="M22 98 L30 16 Q31 6 42 6 H198 Q209 6 210 16 L218 98 Z" fill={metal} />
        <path d="M34 98 L41 22 Q42 16 48 16 H192 Q198 16 199 22 L206 98 Z" fill={`url(#${id}i)`} />
        <rect x="14" y="88" width="212" height="20" rx="9" fill="#3E4258" />
      </svg>
      {children}
      <svg {...layer}>
        <path d="M12 98 H228 V176 Q228 194 210 194 H30 Q12 194 12 176 Z" fill={metal} />
        <rect x="7" y="94" width="226" height="13" rx="6.5" fill={metal} stroke="#7F849A" strokeWidth="1" />
        <rect x="12" y="120" width="216" height="48" fill={`url(#${id}f)`} />
        <path d="M12 119.5 H228 M12 168.5 H228" stroke="#fff" strokeOpacity=".75" strokeWidth="2" />
        <text x="120" y="153" textAnchor="middle" fontWeight="800" fontSize="26" fill="#17112D">
          Figurine
        </text>
      </svg>
    </span>
  );
}
