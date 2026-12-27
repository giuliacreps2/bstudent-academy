import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { CampScene } from "@/components/journal/CampScene";
import { EpisodeTile } from "@/components/series-mvp/EpisodeGrid";
import { INVITE, SERIES_ROUTES as R } from "@/lib/mvp/serie";

// Serie 2c · Dopo 3 episodi, il blocco (mockup serie/04-Serie-2c-Invito)
export default function SeriesInvitePage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Chiudi", href: R.cover }} eyebrow={INVITE.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.translate}>{INVITE.cta}</PrimaryAction>
          <TertiaryAction href={R.cover}>{INVITE.back}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-[22px] text-center">
        <div className="h-[264px] w-[176px] -rotate-3 overflow-hidden rounded-[24px] shadow-[0_24px_50px_rgba(0,0,0,.5)]">
          <CampScene label="La scena dell’episodio 3. Disegno provvisorio" />
        </div>
        <h1 className="text-[34px] font-extrabold leading-tight">{INVITE.title}</h1>
        <p className="text-[18px] leading-snug">{INVITE.text}</p>
        <ul className="grid w-full grid-cols-3 gap-2.5">
          {INVITE.locked.map((n) => (
            <li key={n}>
              <EpisodeTile ep={{ n, state: "locked" }} />
            </li>
          ))}
        </ul>
      </div>
    </FlowScreen>
  );
}
