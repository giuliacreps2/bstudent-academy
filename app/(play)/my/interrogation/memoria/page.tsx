import { Button } from "@/components/journal/Button";
import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { MEMORY as T, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

// Interrogazione 4 · A memoria, solo se vuole (mockup interrogazione/09-Interrogazione-4-Memoria)
export default function OralMemoryPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.solution }} eyebrow={T.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.aloud}>{T.yes}</PrimaryAction>
          <Button href={R.home} variant="secondary" block className="min-h-[52px] text-[17px]">
            {T.later}
          </Button>
          <TertiaryAction href={R.ready}>{T.no}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 items-center">
        <h1 className="text-center text-[40px] font-extrabold leading-tight">{T.title}</h1>
      </div>
    </FlowScreen>
  );
}
