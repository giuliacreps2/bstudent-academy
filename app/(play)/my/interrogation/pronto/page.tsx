import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { Prof } from "@/components/journal/Prof";
import { ORAL_ROUTES as R, READY as T } from "@/lib/mvp/interrogazione";

// Interrogazione 5b · Pronto? Come funzionano i 6 secondi (mockup interrogazione/12-Interrogazione-5-Pronto)
export default function OralReadyPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Esci", href: R.method }} eyebrow={T.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.ask}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.question}>{T.back}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-[22px] text-center">
        <Prof size={220} label="La prof" />
        <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[19px] leading-snug text-j-muted-soft">
          {T.text[0]}
          <b className="text-white">{T.text[1]}</b>
          {T.text[2]}
        </p>
      </div>
    </FlowScreen>
  );
}
