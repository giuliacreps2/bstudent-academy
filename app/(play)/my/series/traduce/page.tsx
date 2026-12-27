import { AnswerField } from "@/components/flow/Correction";
import { Cream, FlowHeader, FlowScreen, Label, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { SERIES_ROUTES as R, TRANSLATE as T } from "@/lib/mvp/serie";

// Serie 3 · Traduce 3 frasi (mockup serie/05-Serie-3-Traduce): ritrova le parole del video
export default function SeriesTranslatePage() {
  return (
    <FlowScreen
      gap="gap-4"
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.invite }} step={{ label: T.step, value: 2, max: 5 }} aa />}
      footer={<PrimaryAction href={R.error}>{T.cta}</PrimaryAction>}
    >
      <Cream as="section" className="flex flex-col gap-1 px-[22px] pb-3.5 pt-[18px]">
        <Label tone="paper">{T.label}</Label>
        <ol className="flex flex-col">
          {T.sentences.map((s, i) => {
            const on = i === T.active;
            return (
              <li key={s} aria-current={on ? "step" : undefined} className={`-mx-3 flex items-baseline gap-2.5 rounded-[14px] p-3 ${on ? "bg-j-latin" : ""}`}>
                <span className={`w-3.5 shrink-0 text-[14px] font-extrabold ${on ? "text-j-ink" : "text-j-ink-muted"}`}>{i + 1}</span>
                <p lang="la" className="text-[18px] leading-[1.45]">
                  {s}
                </p>
              </li>
            );
          })}
        </ol>
      </Cream>
      <Cream className="px-[18px] pb-[18px] pt-3.5">
        <AnswerField id="frase-2" label={`Frase ${T.active + 1}`} defaultValue={T.draft} />
      </Cream>
      <div className="flex flex-wrap items-center gap-x-3">
        <p className="text-[16px] text-j-muted-soft">{T.forgot}</p>
        <TertiaryAction href={R.episode}>{T.rewatch}</TertiaryAction>
      </div>
    </FlowScreen>
  );
}
