import { FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { RULE, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 2d · La regola (mockup versione/06-Versione-2c-Regola): il post-it a righe, l'unico giallo della schermata
export default function VersionRulePage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.context }} eyebrow={RULE.eyebrow} />}
      footer={
        <>
          <p className="text-[17px] font-bold">{RULE.session}</p>
          <PrimaryAction href={R.translate}>{RULE.cta}</PrimaryAction>
        </>
      }
    >
      <div className="j-on-paper relative flex-1 overflow-hidden rounded-j-sheet bg-j-postit pb-6 pl-[60px] pr-[18px] pt-12 text-j-ink [background-image:repeating-linear-gradient(180deg,transparent_0_47px,rgba(42,33,64,.13)_47px_48px)] [background-position:0_-8px]">
        <span aria-hidden="true" className="absolute inset-y-0 left-10 w-0.5 bg-[rgba(42,33,64,.3)]" />
        <div className="flex flex-col gap-12 text-[42px] font-extrabold leading-[1.14]">
          <p>Leggi tutto.</p>
          <p>
            Poi traduci{" "}
            <span className="bg-[linear-gradient(transparent_12%,var(--j-latin)_12%_90%,transparent_90%)] px-1 [box-decoration-break:clone]">fino al punto</span>.
          </p>
          <p>Una frase alla volta.</p>
        </div>
      </div>
    </FlowScreen>
  );
}
