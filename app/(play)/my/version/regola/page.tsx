import { FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { FLOW_ROUTES as R, RULE } from "@/lib/mvp/versionFlow";

// Versione 2d · La regola (mockup 06): il post-it a righe, l'unico giallo della schermata. Il testo sta sulle righe, alte 48px
export default function VersionRulePage() {
  return (
    <FlowScreen
      center
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.context }} eyebrow={RULE.eyebrow} />}
      actions={
        <PrimaryAction href={R.translate} arrow>
          {RULE.cta}
        </PrimaryAction>
      }
    >
      <div className="j-on-paper relative overflow-hidden rounded-j-sheet bg-j-postit pb-12 pl-[60px] pr-5 pt-12 text-j-ink [background-image:repeating-linear-gradient(180deg,transparent_0_47px,rgba(42,33,64,.13)_47px_48px)]">
        <span aria-hidden="true" className="absolute inset-y-0 left-10 w-0.5 bg-[rgba(42,33,64,.3)]" />
        <h1 className="flex flex-col gap-12 text-[38px] font-extrabold leading-[48px] tracking-[-0.01em]">
          <span>Leggi tutto.</span>
          <span>
            Poi traduci{" "}
            <span className="bg-[linear-gradient(transparent_12%,var(--j-latin)_12%_90%,transparent_90%)] px-1 [box-decoration-break:clone]">fino al punto</span>.
          </span>
          <span>Una frase alla volta.</span>
        </h1>
      </div>
      <p className="text-center text-[17px] font-bold">{RULE.session}</p>
    </FlowScreen>
  );
}
