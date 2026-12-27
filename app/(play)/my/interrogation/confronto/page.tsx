import { DarkCard, FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { COMPARE as T, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

// Interrogazione 6e · Il giorno dopo: il confronto (mockup interrogazione/20-Interrogazione-6e-Confronto).
// Una frase sulla prova, mai sulla persona. Le frasi per voti uguali o più bassi le scrive Giulia (DOMANDE.md).
export default function OralComparePage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={T.eyebrow} />}
      footer={<PrimaryAction href={R.home}>{T.cta}</PrimaryAction>}
    >
      <div className="flex flex-1 flex-col justify-center gap-6">
        <div className="grid grid-cols-2 gap-3.5">
          <DarkCard className="flex flex-col gap-2 rounded-[28px] px-2.5 pb-6 pt-[26px] text-center">
            <p className="text-[17px] font-bold">{T.mine.label}</p>
            <p className="text-[104px] font-extrabold leading-none">{T.mine.value}</p>
          </DarkCard>
          <div className="j-on-paper flex flex-col gap-2 rounded-[28px] bg-j-postit px-2.5 pb-6 pt-[26px] text-center text-j-ink">
            <p className="text-[17px] font-bold">{T.prof.label}</p>
            <p className="text-[104px] font-extrabold leading-none">{T.prof.value}</p>
          </div>
        </div>
        <div className="flex flex-col gap-3 text-center">
          <h1 className="text-[36px] font-extrabold leading-tight">{T.title}</h1>
          <p className="text-[19px] leading-snug text-j-muted-soft">{T.text}</p>
        </div>
      </div>
    </FlowScreen>
  );
}
