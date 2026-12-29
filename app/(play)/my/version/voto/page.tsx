import { FlowHeader, FlowScreen, FlowTitle, PrimaryAction } from "@/components/flow/Flow";
import { Washi } from "@/components/journal/Washi";
import { FLOW_ROUTES as R, GRADE } from "@/lib/mvp/versionFlow";

// Versione 6 · Il voto (mockup 16): il voto da solo, sul post-it giallo
export default function VersionGradePage() {
  return (
    <FlowScreen
      center
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={GRADE.eyebrow} />}
      actions={
        <PrimaryAction href={R.grid} arrow>
          {GRADE.cta}
        </PrimaryAction>
      }
    >
      <div className="flex flex-1 flex-col justify-center gap-7">
        <section aria-labelledby="voto" className="@container relative mx-auto w-full max-w-[340px] -rotate-[1.5deg]">
          <Washi className="-top-3 left-1/2 z-10 -translate-x-1/2 rotate-2" />
          <div className="j-on-paper flex flex-col gap-2 rounded-[6px_6px_22px_6px] bg-j-postit px-6 pb-8 pt-9 text-j-ink shadow-j-postit">
            <p id="voto" className="text-[12px] font-extrabold uppercase tracking-[0.1em]">
              {GRADE.label}
            </p>
            {/* Resta in Akt e dentro il post-it anche con «Aa»: è già enorme */}
            <p className="text-center font-[family-name:var(--font-akt-loaded)]! text-[min(190px,55cqw)] font-extrabold leading-[0.95]! tracking-[-0.03em]!">
              {GRADE.value}
            </p>
            <p className="text-center text-[17px] font-bold text-j-ink-muted">{GRADE.scale}</p>
          </div>
        </section>
        <FlowTitle center lead={GRADE.lead}>
          {GRADE.title}
        </FlowTitle>
      </div>
    </FlowScreen>
  );
}
