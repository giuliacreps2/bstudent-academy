import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { SaturdayNote } from "@/components/series-mvp/Saturday";
import { NEXT_SERIES as T, SERIES_ROUTES as R } from "@/lib/mvp/serie";

// Serie 6d · Se non c'è un'altra serie (mockup serie/12-Serie-6d-Prossima)
export default function SeriesNextPage() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={T.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.home}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.cover}>{T.again}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center">
        <SaturdayNote lead={T.lead} day={T.day} />
      </div>
    </FlowScreen>
  );
}
