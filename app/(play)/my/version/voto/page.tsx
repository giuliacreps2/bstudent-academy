import { FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { Washi } from "@/components/journal/Washi";
import { GRADE, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 6 · Il voto (mockup versione/16-Versione-6-Fine): il voto da solo, sul post-it giallo
export default function VersionGradePage() {
  return (
    <FlowScreen
      gap="gap-7"
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={GRADE.eyebrow} />}
      footer={<PrimaryAction href={R.grid}>{GRADE.cta}</PrimaryAction>}
    >
      <div className="flex flex-1 flex-col justify-center gap-7">
        <section aria-labelledby="voto" className="relative mx-auto w-full max-w-[340px] -rotate-[1.5deg]">
          <Washi className="left-1/2 -top-3 z-10 -translate-x-1/2 rotate-2" />
          <div className="j-on-paper flex flex-col gap-2 rounded-[6px_6px_22px_6px] bg-j-postit px-6 pb-8 pt-9 text-j-ink shadow-j-postit">
            <p id="voto" className="text-[12px] font-extrabold uppercase tracking-[0.1em]">
              {GRADE.label}
            </p>
            <p className="text-center text-[190px] font-extrabold leading-[0.95] tracking-[-0.03em]">{GRADE.value}</p>
            <p className="text-center text-[18px] font-bold text-j-ink-muted">{GRADE.scale}</p>
          </div>
        </section>
        <div className="flex flex-col gap-2 text-center">
          <h1 className="text-[30px] font-extrabold leading-tight">{GRADE.title}</h1>
          <p className="text-[18px] text-j-muted-soft">{GRADE.lead}</p>
        </div>
      </div>
    </FlowScreen>
  );
}
