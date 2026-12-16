/* =====================================================================
   Zaino disegnato (tavola 08). Solo decorazione: aria-hidden, il controllo vero è il bottone vicino.
   Corpo lavanda #B79BE0, patta #A386D3, tasca #C9B3EC, maniglia, due fibbie notte e 2 adesivi
   con il bordo bianco. open: la patta si ribalta all'indietro e si vede l'interno (circa 300ms;
   con la riduzione del movimento niente animazione).
   ===================================================================== */

const BODY = "#B79BE0";
const FLAP = "#A386D3";
const POCKET = "#C9B3EC";
const NIGHT = "#17112D";

export function Backpack({ open = false, className = "" }: { open?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 200 236" aria-hidden="true" focusable="false" className={className}>
      {/* maniglia */}
      <path d="M78 62 Q78 30 100 30 Q122 30 122 62" fill="none" stroke={FLAP} strokeWidth="9" strokeLinecap="round" />

      {/* corpo */}
      <rect x="28" y="58" width="144" height="172" rx="36" fill={BODY} />

      {/* interno, si vede solo da aperto */}
      <ellipse
        cx="100"
        cy="66"
        rx="62"
        ry="13"
        fill="#2A2140"
        className="transition-opacity duration-300 motion-reduce:transition-none"
        style={{ opacity: open ? 1 : 0 }}
      />

      {/* tasca */}
      <rect x="50" y="150" width="100" height="62" rx="18" fill={POCKET} />
      <path d="M50 172 H150" stroke={FLAP} strokeWidth="3" strokeLinecap="round" />

      {/* patta con le fibbie: da aperta si ribalta sopra */}
      <g
        className="transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transformBox: "fill-box", transformOrigin: "top", transform: open ? "scaleY(-0.55)" : "none" }}
      >
        <path d="M28 92 Q28 58 62 58 H138 Q172 58 172 92 V120 Q172 136 156 136 H44 Q28 136 28 120 Z" fill={FLAP} />
        <rect x="60" y="124" width="16" height="24" rx="5" fill={NIGHT} />
        <rect x="124" y="124" width="16" height="24" rx="5" fill={NIGHT} />
        <rect x="64" y="130" width="8" height="6" rx="2" fill={FLAP} />
        <rect x="128" y="130" width="8" height="6" rx="2" fill={FLAP} />
      </g>

      {/* adesivi con il bordo bianco */}
      <circle cx="140" cy="196" r="17" fill="#FFFFFF" />
      <text x="140" y="203" textAnchor="middle" fontSize="20">
        ⭐
      </text>
      <circle cx="52" cy="200" r="16" fill="#FFFFFF" transform="rotate(-8 52 200)" />
      <text x="52" y="207" textAnchor="middle" fontSize="18" transform="rotate(-8 52 200)">
        🦉
      </text>
    </svg>
  );
}
