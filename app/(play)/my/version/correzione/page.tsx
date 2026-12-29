import { WhyCard, WrittenCard } from "@/components/flow/Correction";
import { AiNotice, COLS_3_3, FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { CORRECTION, ERRORS, FLOW_ROUTES as R } from "@/lib/mvp/versionFlow";

// Versione 5 · Correzione, un errore alla volta (mockup 14).
// Nel mockup c'è solo l'errore 1 di 3: «Ho capito, il prossimo» porta a «Per oggi hai finito»
export default function VersionCorrectionPage() {
  const error = ERRORS[0];
  return (
    <FlowScreen
      header={
        <FlowHeader
          aa
          lead={{ kind: "back", label: "Indietro", href: R.reread }}
          step={{ label: `Errore 1 di ${CORRECTION.total}`, value: 1, max: CORRECTION.total }}
        />
      }
      title={error.title}
      lead={<AiNotice />}
      actions={
        <PrimaryAction href={R.done} arrow>
          {CORRECTION.next}
        </PrimaryAction>
      }
    >
      <div className={`${COLS_3_3} items-start`}>
        <WrittenCard written={error.written} correction={error.correction} />
        <WhyCard why={error.why} />
      </div>
    </FlowScreen>
  );
}
