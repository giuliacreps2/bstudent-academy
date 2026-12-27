import { Cream, FlowHeader, FlowScreen, Label, PrimaryAction } from "@/components/flow/Flow";
import { RereadList } from "@/components/version-mvp/RereadList";
import { REREAD, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 4 · Rilegge ad alta voce (mockup versione/13-Versione-4-Rilegge)
export default function VersionRereadPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.translate }} eyebrow={REREAD.eyebrow} aa />}
      footer={<PrimaryAction href={R.correction}>{REREAD.cta}</PrimaryAction>}
    >
      <h1 className="text-[30px] font-extrabold leading-tight">{REREAD.title}</h1>
      <p className="-mt-2 text-[17px] leading-snug text-j-muted-soft">{REREAD.lead}</p>
      <Cream as="section" className="flex flex-col gap-3.5 px-[22px] py-5">
        <Label tone="paper">{REREAD.label}</Label>
        <RereadList />
      </Cream>
      <div className="flex flex-col gap-1">
        <h2 className="text-[18px] font-extrabold">{REREAD.question}</h2>
        <p className="text-[16px] leading-snug text-j-muted-soft">{REREAD.tip}</p>
      </div>
    </FlowScreen>
  );
}
