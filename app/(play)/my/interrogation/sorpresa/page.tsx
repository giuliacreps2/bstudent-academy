import { Button } from "@/components/journal/Button";
import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { ORAL_ROUTES as R, SURPRISE as T } from "@/lib/mvp/interrogazione";

// Interrogazione 1b · Se sceglie il testo a sorpresa (mockup interrogazione/02-Interrogazione-1b-Sorpresa)
export default function OralSurprisePage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.method }} eyebrow={T.eyebrow} />}
      footer={
        <>
          <Button href={R.study} block className="min-h-[52px] bg-[#F0B4D0] text-[17px] text-j-ink hover:bg-[#f5c6dc]">
            {T.cta}
          </Button>
          <TertiaryAction href={R.method}>{T.back}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center gap-5 text-center">
        <p aria-hidden="true" className="text-[110px] leading-none">
          {T.emoji}
        </p>
        <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[18px] leading-snug text-j-muted-soft">{T.text}</p>
      </div>
    </FlowScreen>
  );
}
