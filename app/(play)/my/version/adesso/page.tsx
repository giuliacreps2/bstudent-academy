import { ArrowRight } from "lucide-react";
import { COLS_4_2, DarkCard, FlowHeader, FlowScreen, TertiaryAction } from "@/components/flow/Flow";
import { Bustina } from "@/components/journal/Bustina";
import { Button } from "@/components/journal/Button";
import { FLOW_ROUTES as R, NEXT } from "@/lib/mvp/versionFlow";

// Versione 6b · E adesso (mockup 18): Studia in rosa, accanto la bustina e la prova facoltativa
export default function VersionNextPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.grid }} eyebrow={NEXT.eyebrow} />}
      title={NEXT.title}
      actions={<TertiaryAction href={R.home}>{NEXT.home}</TertiaryAction>}
    >
      <div className={`${COLS_4_2} items-start`}>
        <section aria-labelledby="da-fare" className="j-on-paper flex flex-col items-start gap-2.5 rounded-j-sheet bg-j-studia p-6 text-j-ink">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.1em]">{NEXT.study.label}</p>
          <h2 id="da-fare" className="text-[38px] font-extrabold leading-[1.05] tracking-[-0.01em]">
            {NEXT.study.topic}
          </h2>
          <p className="text-[17px] leading-snug text-j-ink-muted">{NEXT.study.text}</p>
          <Button href={R.study} surface="paper" className="mt-3 w-full md:w-auto">
            {NEXT.study.cta}
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2.75} />
          </Button>
        </section>
        <div className="flex flex-col gap-6">
          <DarkCard as="section" className="flex flex-col gap-3.5 p-5">
            <div className="flex items-center gap-4">
              <Bustina width={48} palette="coral" fill={NEXT.pack.fill} label={`Bustina: ${NEXT.pack.title}`} />
              <div className="flex flex-col gap-1">
                <h2 className="text-[17px] font-extrabold">{NEXT.pack.title}</h2>
                <p className="text-[15px] leading-snug text-j-on-night-muted">{NEXT.pack.text}</p>
              </div>
            </div>
            <p className="text-[15px] font-bold">{NEXT.pack.next}</p>
          </DarkCard>
          <div className="flex items-center justify-between gap-3 px-1">
            <div className="flex flex-col gap-0.5">
              <h2 className="text-[17px] font-extrabold leading-snug">{NEXT.quiz.title}</h2>
              <p className="text-[15px] text-j-on-night-muted">{NEXT.quiz.text}</p>
            </div>
            {/* TODO (Giulia): le 4 domande non hanno un mockup, il tasto non porta ancora da nessuna parte */}
            <TertiaryAction>{NEXT.quiz.cta}</TertiaryAction>
          </div>
        </div>
      </div>
    </FlowScreen>
  );
}
