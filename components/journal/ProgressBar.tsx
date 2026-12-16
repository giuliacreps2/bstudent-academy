import { subjectColor, subjectOutline } from "@/components/journal/subject";

/* =====================================================================
   Barra di avanzamento (regola 14): tinta piena, nessun gradiente.
   - variant="skill": bianco caldo, tutte uguali (le distinguono emoji e nome), binario color nota.
   - variant="subject": colore della materia con un contorno sottile più scuro, per vedersi sulla carta.
   A barra piena compare ✅ (regola 15). role="progressbar" con nome e valori.
   ===================================================================== */

export function ProgressBar({
  value,
  max,
  label,
  valueText,
  variant = "skill",
  subject,
  surface = "night",
  size = "md",
  showCount = false,
  className = "",
}: {
  value: number;
  max: number;
  /** Nome accessibile, es. «Traduzione» */
  label: string;
  /** Es. «35 punti al livello 4» */
  valueText?: string;
  variant?: "skill" | "subject";
  subject?: string | null;
  /** Dove sta la barra: cambia il colore del binario */
  surface?: "night" | "paper";
  size?: "sm" | "md";
  /** Mostra «2/4» accanto (aria-hidden: il valore lo dice già la barra) */
  showCount?: boolean;
  className?: string;
}) {
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.max(0, Math.min(value, safeMax));
  const pct = Math.round((clamped / safeMax) * 100);
  const full = clamped >= safeMax && max > 0;
  const height = size === "sm" ? "h-1" : "h-2.5";
  const track = surface === "paper" ? "bg-white/60" : "bg-j-track";
  const isSubject = variant === "subject";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={clamped}
        aria-valuetext={valueText}
        className={`block flex-1 overflow-hidden rounded-full ${height} ${track} ${isSubject ? "border" : ""}`}
        style={isSubject ? { borderColor: subjectOutline(subject) } : undefined}
      >
        <span
          className={`block h-full rounded-full ${isSubject ? "" : "bg-j-warm-white"}`}
          style={{
            width: `${pct}%`,
            ...(isSubject ? { background: subjectColor(subject), boxShadow: pct > 0 && pct < 100 ? `inset -1px 0 0 ${subjectOutline(subject)}` : undefined } : {}),
          }}
        />
      </span>
      {showCount && (
        <span aria-hidden="true" className="shrink-0 text-[14px] font-bold">
          {clamped}/{max}
        </span>
      )}
      {full && (
        <span role="img" aria-label="completato" className="shrink-0 text-[14px]">
          ✅
        </span>
      )}
    </div>
  );
}
