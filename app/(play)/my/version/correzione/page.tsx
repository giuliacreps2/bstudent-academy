import { WhyCard, WrittenCard } from "@/components/flow/Correction";
import { AiNotice, FlowHeader, FlowScreen, FlowTitle, PrimaryAction } from "@/components/flow/Flow";
import { CORRECTION, ERRORS, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 5 · Correzione, un errore alla volta (mockup versione/14-Versione-5-Correzione).
// Nel mockup c'è solo l'errore 1 di 3: «Ho capito, il prossimo →» porta a «Per oggi hai finito».
export default function VersionCorrectionPage() {
  const e = ERRORS[0];
  return (
    <FlowScreen
      header={
        <FlowHeader
          lead={{ kind: "back", label: "Indietro", href: R.reread }}
          step={{ label: `Errore 1 di ${CORRECTION.total}`, value: 1, max: CORRECTION.total }}
          aa
        />
      }
      footer={<PrimaryAction href={R.done}>{CORRECTION.next}</PrimaryAction>}
    >
      <FlowTitle size="md" lead={<AiNotice />}>
        {e.title}
      </FlowTitle>
      <WrittenCard written={e.written} correction={e.correction} />
      <WhyCard why={e.why} />
    </FlowScreen>
  );
}
