import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { Bustina } from "@/components/journal/Bustina";
import { PackLine, SaturdayNote } from "@/components/series-mvp/Saturday";
import { SATURDAY as T, SERIES_ROUTES as R } from "@/lib/mvp/serie";

// Serie 6b · Se il seguito non è pronto (mockup serie/10-Serie-6c-Sabato)
export default function SeriesSaturdayPage() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<FlowHeader lead={{ kind: "close", label: "Chiudi", href: R.cover }} eyebrow={T.eyebrow} />}
      footer={
        <>
          {/* TODO (DOMANDE.md): l'avviso vero (notifica) va fatto nel backend; come nel mockup porta alla Home */}
          <PrimaryAction href={R.home}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.words}>{T.words}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center gap-[22px]">
        <SaturdayNote lead={T.lead} day={T.day} />
        <PackLine art={<Bustina width={34} palette="mint" fill={T.pack.fill} />}>{T.pack.text}</PackLine>
      </div>
    </FlowScreen>
  );
}
