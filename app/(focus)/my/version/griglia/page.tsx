import { COLS_4_2, DarkCard, FlowTitle, Label, PrimaryAction, StepBar } from "@/components/flow/Flow";
import { FLOW_ROUTES as R, GRID } from "@/lib/mvp/versionFlow";

// Versione 6a · La griglia (mockup 17), con il totale accanto. All'arrivo le barre si riempiono una dopo l'altra fino al loro livello. Voci e punti sono un esempio: li dà Giulia.
// Il bottone bianco sta alla stessa altezza di quello di /my/version/voto (min-h: dove finisce là); se la griglia è più lunga dello schermo, scende
export default function VersionGridPage() {
  return (
    <div className="@container flex min-h-[calc(100dvh-132px)] flex-col gap-6 pt-[56px] md:min-h-[calc(50dvh+177px)] md:pt-[72px]">
      <FlowTitle>{GRID.title}</FlowTitle>
      <div className={`${COLS_4_2} items-start`}>
        <DarkCard as="section" labelledBy="griglia" className="flex flex-col gap-5 p-5 md:p-6">
          <Label>
            <span id="griglia">{GRID.label}</span>
          </Label>
          <ul className="flex flex-col gap-6">
            {GRID.rows.map((r, i) => (
              <li key={r.item} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-[17px] font-extrabold leading-snug">{r.item}</h2>
                  <p className="shrink-0 text-[15px] text-j-on-night-muted">
                    <b className="text-[17px] text-white">{r.score}</b> su {r.max}
                  </p>
                </div>
                <StepBar value={r.value} max={r.of} label={`${r.item} ${r.score} su ${r.max}`} fillDelay={200 + i * 150} />
                <p className="text-[15px] leading-snug text-j-on-night-muted">{r.note}</p>
              </li>
            ))}
          </ul>
        </DarkCard>
        <DarkCard as="section" className="flex flex-col gap-1 p-5 md:p-6">
          <h2 className="text-[17px] font-extrabold">Totale</h2>
          <p className="text-[38px] font-extrabold leading-[1.05] tracking-[-0.01em]">{GRID.total}</p>
        </DarkCard>
      </div>
      <div className="mt-auto md:self-end">
        <PrimaryAction href={R.next} arrow>
          {GRID.cta}
        </PrimaryAction>
      </div>
    </div>
  );
}
