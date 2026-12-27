/* =====================================================================
   Cerchio «Pensaci / Dillo a voce» (Interrogazione 3b e 3c, Studia «a voce»; mockup 27/12/2026).
   Tre anelli azzurrini che respirano (8 s). «Pensaci»: solo la scritta, cerchio grande (270).
   «Dillo a voce»: le cinque barre della voce che si muovono e la scritta, cerchio da 190.
   L'app sente solo se il ragazzo sta parlando: niente registrazione (DECISIONI).
   Con la riduzione del movimento niente animazioni.
   ===================================================================== */

const BARS = [18, 32, 24, 36, 20];

export function VoiceCircle({ mode, label }: { mode: "think" | "speak"; label?: string }) {
  const size = mode === "think" ? 270 : 190;
  const step = size / 10;
  const text = label ?? (mode === "think" ? "Pensaci" : "Dillo a voce");
  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        {[0.12, 0.18, 0.28].map((alpha, i) => (
          <span
            key={alpha}
            aria-hidden="true"
            className="j-breathe absolute rounded-full"
            style={{ inset: i * step, background: `rgba(169,179,224,${alpha})` }}
          />
        ))}
        <div className="relative flex flex-col items-center gap-1.5">
          {mode === "speak" && (
            <div aria-hidden="true" className="flex h-[38px] items-center justify-center gap-1.5">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className="j-voice w-1.5 rounded-[9px] bg-[#fff]"
                  style={{ height: h, animationDelay: `${-0.17 * i}s` }}
                />
              ))}
            </div>
          )}
          <p role="status" className={`font-extrabold ${mode === "think" ? "text-[24px]" : "text-[17px]"}`}>
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}
