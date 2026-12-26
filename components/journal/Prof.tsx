/* =====================================================================
   La prof o il prof (disegno provvisorio dei mockup, 27/12/2026).
   Si sceglie una volta (Interrogazione 5a), poi vale ovunque: video, dubbi, interrogazione.
   - who: "prof" (la prof, capelli castani) o "prof-m" (il prof, capelli scuri e maglia verde);
   - mood: calm (sorride), worried (bocca dritta, sopracciglia: il cerchio è rosso),
     angry (bocca in giù, sopracciglia aggrottate: ancora silenzio);
   - bg: colore del tondo, di solito verde chiaro; in interrogazione cambia col cerchio.
   ===================================================================== */

export type ProfWho = "prof" | "prof-m";
export type ProfMood = "calm" | "worried" | "angry";

/** Fondo del tondo nei mockup: verde chiaro, poi giallo e rosa quando la prof si spazientisce */
export const PROF_BG = { calm: "#BDEBD3", worried: "#F0DCA8", angry: "#F3A99A" } as const;

export function Prof({
  who = "prof",
  mood = "calm",
  bg = PROF_BG.calm,
  size = 40,
  label,
  className = "",
}: {
  who?: ProfWho;
  mood?: ProfMood;
  bg?: string;
  size?: number;
  /** Nome accessibile; senza, il disegno è decorativo */
  label?: string;
  className?: string;
}) {
  const woman = who === "prof";
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const };
  return (
    <svg
      {...a11y}
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`block shrink-0 rounded-full ${className}`}
    >
      <circle cx="100" cy="100" r="100" fill={bg} />
      <path d="M30 200c4-42 34-56 70-56s66 14 70 56z" fill={woman ? "#2350b8" : "#2f6b4f"} />
      <path d="M82 148l18 24 18-24z" fill="#fff" />
      <rect x="88" y="122" width="24" height="34" rx="12" fill="#d9a27e" />
      {woman ? (
        <path d="M56 104c-6-46 16-66 44-66s50 20 44 66c-2 14-10 20-16 22H72c-6-2-14-8-16-22z" fill="#6b3b2a" />
      ) : (
        <path d="M62 96c-6-40 12-56 38-56s44 16 38 56z" fill="#3b3230" />
      )}
      <ellipse cx="100" cy="98" rx="33" ry="38" fill="#eebc98" />
      {woman ? (
        <path d="M66 92c4-26 18-34 36-34 16 0 30 10 32 34-14-2-28-10-36-20-8 12-18 18-32 20z" fill="#6b3b2a" />
      ) : (
        <path d="M66 86c0-22 16-32 36-32 18 0 32 10 32 32-10-10-22-14-34-14s-24 4-34 14z" fill="#3b3230" />
      )}
      <circle cx="87" cy="102" r="11" fill="none" stroke="#2a2140" strokeWidth="3" />
      <circle cx="113" cy="102" r="11" fill="none" stroke="#2a2140" strokeWidth="3" />
      <path d="M98 102h4" stroke="#2a2140" strokeWidth="3" />
      <circle cx="87" cy="102" r="3" fill="#2a2140" />
      <circle cx="113" cy="102" r="3" fill="#2a2140" />
      {mood === "calm" && <path d="M90 121q10 7 20 0" stroke="#8e3b2f" strokeWidth="3" fill="none" strokeLinecap="round" />}
      {mood === "worried" && (
        <>
          <path d="M90 123h20" stroke="#8e3b2f" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M78 87h16M106 83l16 3" stroke="#3b221a" strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {mood === "angry" && (
        <>
          <path d="M89 126q11 -9 22 0" stroke="#8e3b2f" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M76 83l19 7M124 83l-19 7" stroke="#3b221a" strokeWidth="5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
