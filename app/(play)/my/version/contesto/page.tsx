import { FlowHeader, FlowScreen, FlowTitle, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { CampScene } from "@/components/journal/CampScene";
import { CONTEXT, VERSION, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 2c · Titolo e contesto (mockup versione/05-Versione-2d-Contesto): il video breve in verticale
export default function VersionContextPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.before }} eyebrow={CONTEXT.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.rule}>{CONTEXT.watch}</PrimaryAction>
          <TertiaryAction href={R.rule}>{CONTEXT.skip}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-col gap-2">
        <FlowTitle lead={VERSION.source}>
          <span className="text-[36px]">{VERSION.title}</span>
        </FlowTitle>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <div className="relative h-[450px] w-[264px] overflow-hidden rounded-j-sheet shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
          <CampScene />
          <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(16,10,34,.92)_90%)]" />
          <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-0.5 px-4 text-center">
            <p className="text-[21px] font-extrabold leading-tight">{CONTEXT.videoTitle}</p>
            <p className="text-[15px]">{CONTEXT.videoLength}</p>
          </div>
        </div>
      </div>
    </FlowScreen>
  );
}
