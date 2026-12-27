import { DarkCard, FlowHeader, FlowScreen, Label, PrimaryAction, StepBar } from "@/components/flow/Flow";
import { GRID, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 6a · La griglia (mockup versione/17-Versione-6a-Griglia). Voci e punti sono un esempio: li dà Giulia.
export default function VersionGridPage() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.grade }} eyebrow={GRID.eyebrow} />}
      footer={<PrimaryAction href={R.next}>{GRID.cta}</PrimaryAction>}
    >
      <h1 className="text-[30px] font-extrabold leading-tight">{GRID.title}</h1>
      <DarkCard as="section" labelledBy="griglia" className="flex flex-col gap-5 p-[22px]">
        <Label>
          <span id="griglia">{GRID.label}</span>
        </Label>
        <ul className="flex flex-col gap-5">
          {GRID.rows.map((r) => (
            <li key={r.item} className="flex flex-col gap-[7px]">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[17px] font-extrabold leading-snug">{r.item}</p>
                <p className="shrink-0 text-[15px] text-j-muted-soft">
                  <b className="text-[20px] text-white">{r.score}</b> su {r.max}
                </p>
              </div>
              <StepBar value={r.value} max={r.of} label={`${r.item} ${r.score} su ${r.max}`} />
              <p className="text-[15px] leading-snug text-j-muted-soft">{r.note}</p>
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between gap-3 border-t border-j-hairline pt-4">
          <p className="text-[17px] font-extrabold">Totale</p>
          <p className="text-[20px] font-extrabold">{GRID.total}</p>
        </div>
      </DarkCard>
    </FlowScreen>
  );
}
