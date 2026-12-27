import { DarkCard, FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { DONE, VERSION, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 5b · Per oggi ha finito (mockup versione/15-Versione-5b-Visti).
// Come nel mockup «Vai al voto!» porta alla Home (DOMANDE.md: forse deve portare al voto).
export default function VersionDonePage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={VERSION.title} />}
      footer={
        <>
          <PrimaryAction href={R.home}>{DONE.cta}</PrimaryAction>
          <TertiaryAction href={R.translate}>{DONE.continue}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center gap-5">
        <div className="flex flex-col gap-4 text-center">
          <p aria-hidden="true" className="text-[96px] leading-none">
            {DONE.emoji}
          </p>
          <h1 className="text-[36px] font-extrabold leading-tight">{DONE.title}</h1>
          <p className="text-[18px] leading-snug text-j-muted-soft">
            {DONE.lead[0]}
            <br />
            {DONE.lead[1]}
          </p>
        </div>
        <DarkCard className="flex items-center gap-4 p-5">
          <p aria-hidden="true" className="text-[32px] leading-none">
            {DONE.tomorrow.emoji}
          </p>
          <div className="flex flex-col gap-1">
            <h2 className="text-[19px] font-extrabold leading-tight">{DONE.tomorrow.title}</h2>
            <p className="text-[16px] text-j-muted-soft">{DONE.tomorrow.text}</p>
          </div>
        </DarkCard>
      </div>
    </FlowScreen>
  );
}
