import { Button } from "@/components/journal/Button";
import { Bustina } from "@/components/journal/Bustina";
import { DarkCard, FlowHeader, FlowScreen, TertiaryAction } from "@/components/flow/Flow";
import { NEXT, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 6b · E adesso (mockup versione/18-Versione-6b-Ora): Studia in rosa, la prova facoltativa, la bustina a step
export default function VersionNextPage() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.grid }} eyebrow={NEXT.eyebrow} />}
      footer={<TertiaryAction href={R.home}>{NEXT.home}</TertiaryAction>}
    >
      <h1 className="text-[30px] font-extrabold leading-tight">{NEXT.title}</h1>
      <section aria-labelledby="da-fare" className="j-on-paper flex flex-col gap-2.5 rounded-[36px] bg-j-studia p-6 text-j-ink">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.1em]">{NEXT.study.label}</p>
        <h2 id="da-fare" className="text-[28px] font-extrabold leading-tight">
          {NEXT.study.topic}
        </h2>
        <p className="text-[17px] leading-snug text-j-ink-muted">{NEXT.study.text}</p>
        <Button href={R.study} surface="paper" block className="mt-1 min-h-[52px] text-[17px]">
          {NEXT.study.cta}
        </Button>
      </section>
      <div className="flex items-center justify-between gap-3 px-1">
        <div className="flex flex-col gap-0.5">
          <p className="text-[16px] font-bold">{NEXT.quiz.title}</p>
          <p className="text-[15px] text-j-muted-soft">{NEXT.quiz.text}</p>
        </div>
        {/* TODO (DOMANDE.md): le 4 domande a catena non hanno un mockup */}
        <TertiaryAction>{NEXT.quiz.cta}</TertiaryAction>
      </div>
      <DarkCard className="flex flex-col gap-3.5 px-5 py-[18px]">
        <div className="flex items-center gap-4">
          <Bustina width={48} fill={NEXT.pack.fill} label={`Bustina: ${NEXT.pack.title}`} />
          <div className="flex flex-col gap-1">
            <h2 className="text-[18px] font-extrabold">{NEXT.pack.title}</h2>
            <p className="text-[16px] leading-snug text-j-muted-soft">{NEXT.pack.text}</p>
          </div>
        </div>
        <p className="text-[16px] font-bold">{NEXT.pack.next}</p>
      </DarkCard>
    </FlowScreen>
  );
}
