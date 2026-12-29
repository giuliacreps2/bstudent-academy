import { DarkCard, FlowHeader, FlowScreen, FlowTitle, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { DONE, FLOW_ROUTES as R, VERSION } from "@/lib/mvp/versionFlow";

// Versione 5b · Per oggi ha finito (mockup 15)
export default function VersionDonePage() {
  return (
    <FlowScreen
      center
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={VERSION.title} />}
      actions={
        <>
          <PrimaryAction href={R.grade}>{DONE.cta}</PrimaryAction>
          <TertiaryAction href={R.translate}>{DONE.continue}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center gap-6">
        <p aria-hidden="true" className="text-center text-[96px] leading-none">
          {DONE.emoji}
        </p>
        <FlowTitle
          center
          lead={
            <>
              {DONE.lead[0]}
              <br />
              {DONE.lead[1]}
            </>
          }
        >
          {DONE.title}
        </FlowTitle>
        <DarkCard className="flex items-center gap-4 p-5">
          <p aria-hidden="true" className="text-[32px] leading-none">
            {DONE.tomorrow.emoji}
          </p>
          <div className="flex flex-col gap-1">
            <h2 className="text-[17px] font-extrabold leading-tight">{DONE.tomorrow.title}</h2>
            <p className="text-[17px] leading-snug text-j-on-night-muted">{DONE.tomorrow.text}</p>
          </div>
        </DarkCard>
      </div>
    </FlowScreen>
  );
}
