import { FlowHeader, FlowScreen } from "@/components/flow/Flow";
import { WordList } from "@/components/series-mvp/WordList";
import { SERIES_ROUTES as R, WORDS } from "@/lib/mvp/serie";

// Serie 7 · Il quaderno delle parole (mockup serie/13-Serie-7-Parole)
export default function SeriesWordsPage() {
  return (
    <FlowScreen gap="gap-[22px]" header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.end }} eyebrow={WORDS.eyebrow} />}>
      <div className="flex items-center gap-5">
        <div aria-hidden="true" className="flex h-[104px] w-[85px] shrink-0 overflow-hidden rounded-[3px_9px_9px_3px] bg-[#F0B4D0]">
          <div className="flex w-3.5 flex-col items-center justify-around bg-[#B24A84] py-3">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[7px] rounded-full border-2 border-white" />
            ))}
          </div>
          <div className="flex flex-1 items-center justify-center text-[50px]">🔤</div>
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="text-[28px] font-extrabold leading-tight">{WORDS.title}</h1>
          <p className="text-[17px] text-j-muted-soft">{WORDS.count}</p>
        </div>
      </div>
      <WordList />
      <p className="text-center text-[15px] text-j-muted-soft">{WORDS.tip}</p>
    </FlowScreen>
  );
}
