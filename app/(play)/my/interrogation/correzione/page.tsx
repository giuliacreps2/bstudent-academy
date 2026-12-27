import { Rich } from "@/components/flow/Correction";
import { Cream, FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { CORRECTION as T, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

// Interrogazione 3 · Correzione, un errore alla volta (mockup interrogazione/05-Interrogazione-3-Correzione)
export default function OralCorrectionPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.text }} step={{ label: T.step, value: 1, max: 1 }} aa />}
      footer={
        <>
          <PrimaryAction href={R.question}>{T.cta}</PrimaryAction>
          <div className="flex items-center gap-1">
            <p className="text-[14px] text-j-muted-soft">{T.ai}</p>
            {/* TODO (DOMANDE.md): dove va la segnalazione */}
            <button type="button" className="min-h-11 px-2 text-[14px] font-bold text-j-tertiary underline underline-offset-4 hover:text-white">
              {T.report}
            </button>
          </div>
        </>
      }
    >
      <Cream as="section" labelledBy="corretta" className="flex flex-col gap-3.5 px-6 pb-[30px] pt-[26px]">
        <h1 id="corretta" className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-ink-muted">
          {T.label}
        </h1>
        <p className="text-[27px] leading-snug">
          <Rich text={T.sentence} />
        </p>
      </Cream>
      <section aria-labelledby="perche" className="j-on-paper flex flex-col gap-3.5 rounded-[28px] bg-j-postit px-6 pb-[30px] pt-[26px] text-j-ink">
        <h2 id="perche" className="text-[12px] font-extrabold uppercase tracking-[0.1em]">
          {T.why}
        </h2>
        <p className="text-[27px] leading-snug">
          <Rich text={T.whyText} />
        </p>
      </section>
    </FlowScreen>
  );
}
