// Barra d'avanzamento: oro solo sulla parte fatta, valori in tappe (non in percentuale).
export function AchievementBar({ done, total, label }: { done: number; total: number; label: string }) {
  const width = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      aria-valuetext={`${done} di ${total}`}
      className="h-2 w-full overflow-hidden rounded-full bg-hairline"
    >
      <div className="bs-achievement h-full rounded-full" style={{ width: `${width}%` }} />
    </div>
  );
}
