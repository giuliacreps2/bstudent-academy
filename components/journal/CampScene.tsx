/* =====================================================================
   Il campo romano di notte, con i nemici davanti alla porta (disegno provvisorio dei mockup,
   27/12/2026): Versione 2c «Titolo e contesto» e la copertina della serie «Battaglie».
   Riempie il contenitore (slice). open: la porta aperta, con i soldati dentro (Serie 6a).
   ===================================================================== */

const TORCH = (
  <>
    <path d="M-3 0h6v70h-6z" fill="#5B3A22" />
    <path d="M0-46c16 18 18 30 11 42q-11 12-22 0c-6-12 7-20 11-42z" fill="#FF9B5C" />
    <path d="M0-22c7 9 7 14 4 20q-4 4-8 0c-3-6 2-10 4-20z" fill="#FFE0A3" />
  </>
);

const ENEMY = (
  <>
    <path d="M-16-6q0-20 16-20t16 20v8h-32z" />
    <path d="M-3-42h6v18h-6zM-14-40q14-14 28 0l-3 6h-22z" />
    <path d="M-26 6q26-14 52 0v130h-52z" />
  </>
);

const SOLDIER = (
  <>
    <path d="M-14 0q0-22 14-22t14 22z" />
    <path d="M-22 6h44v90h-44z" />
  </>
);

const ENEMIES_CLOSED = [
  [30, 700, 1.1],
  [104, 716, 1.15],
  [170, 740, 1.2],
  [246, 736, 1.2],
  [300, 712, 1.15],
  [366, 704, 1.1],
];
const ENEMIES_OPEN = [
  [24, 770, 1],
  [110, 784, 1],
  [196, 790, 1],
  [282, 784, 1],
  [368, 770, 1],
];

export function CampScene({ open = false, label = "Il campo romano di notte, con i nemici davanti alla porta. Disegno provvisorio", className = "" }: { open?: boolean; label?: string; className?: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" className={`block ${className}`}>
      <rect width="390" height="844" fill="#1E2B5C" />
      <circle cx="292" cy="168" r="42" fill="#F3EBD2" />
      <g fill="#FFFFFF" opacity=".7">
        <circle cx="60" cy="150" r="2" />
        <circle cx="130" cy="220" r="2" />
        <circle cx="196" cy="140" r="2" />
        <circle cx="350" cy="260" r="2" />
        <circle cx="40" cy="280" r="2" />
      </g>
      <path d="M0 420L90 310l70 80 90-130 80 110 60-50v300H0z" fill="#2E3F7A" />
      <path d="M0 590h390v254H0z" fill="#4A3560" />
      <path d="M10 560l50-74 50 74zM290 560l46-66 46 66z" fill="#E9D8B4" />
      <path d="M50 560l10-34 10 34zM327 560l9-30 9 30z" fill="#4A3560" />
      <path d="M0 560h390v44H0z" fill="#6A4229" />
      <path d="M0 560l15-16 15 16 15-16 15 16 15-16 15 16 15-16 15 16h150l15-16 15 16 15-16 15 16 15-16 15 16 15-16 15 16v8H0z" fill="#7A4B2C" />
      <path d="M150 470h90v130h-90z" fill={open ? "#F7C98B" : "#2A1A2E"} />
      {open ? (
        [
          [168, 540],
          [195, 530],
          [222, 540],
          [182, 562],
          [209, 562],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(.42)`} fill="#3A2440">
            {SOLDIER}
          </g>
        ))
      ) : (
        <path d="M194 470v130M150 512h90M150 556h90" stroke="#4A2F2A" strokeWidth="5" />
      )}
      <path d="M126 430h26v176h-26zM238 430h26v176h-26z" fill="#7A4B2C" />
      <path d="M112 404h166v36H112z" fill="#8F5A36" />
      {!open &&
        [
          [66, 640, 1.15],
          [322, 626, 1.2],
          [196, 690, 1],
        ].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            {TORCH}
          </g>
        ))}
      {(open ? ENEMIES_OPEN : ENEMIES_CLOSED).map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#120C24">
          {ENEMY}
        </g>
      ))}
    </svg>
  );
}
