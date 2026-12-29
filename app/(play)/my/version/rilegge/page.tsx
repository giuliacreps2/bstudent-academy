import { COLS_3_3, FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { LINE_LABEL, LinedSheet } from "@/components/flow/LinedSheet";
import { RereadList } from "@/components/version/RereadList";
import { TextCard } from "@/components/version/TextCard";
import { FLOW_ROUTES as R, REREAD } from "@/lib/mvp/versionFlow";

// Versione 4 · Rilegge ad alta voce (mockup 13). Da computer accanto c'è il testo latino
export default function VersionRereadPage() {
  return (
    <FlowScreen
      header={<FlowHeader aa lead={{ kind: "back", label: "Indietro", href: R.translate }} eyebrow={REREAD.eyebrow} />}
      title={REREAD.title}
      lead={REREAD.lead}
      actions={
        <PrimaryAction href={R.correction} arrow>
          {REREAD.cta}
        </PrimaryAction>
      }
    >
      <div className={COLS_3_3}>
        <TextCard className="hidden @min-[960px]:block" />
        <div className="flex flex-col gap-5">
          <LinedSheet>
            <p className={`${LINE_LABEL} pl-[52px]`}>{REREAD.label}</p>
            <RereadList />
          </LinedSheet>
          <div className="flex flex-col gap-1">
            <h2 className="text-[17px] font-extrabold">{REREAD.question}</h2>
            <p className="text-[17px] leading-snug text-j-on-night-muted">{REREAD.tip}</p>
          </div>
        </div>
      </div>
    </FlowScreen>
  );
}
