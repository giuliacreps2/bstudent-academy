import { FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { Bustina } from "@/components/journal/Bustina";
import { EpisodeTile } from "@/components/series-mvp/EpisodeGrid";
import { PackLine } from "@/components/series-mvp/Saturday";
import { SERIES_ROUTES as R, UNLOCKED as U } from "@/lib/mvp/serie";

// Serie 6 · Episodi sbloccati (mockup serie/08-Serie-6-Finale)
export default function SeriesUnlockedPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Chiudi", href: R.cover }} eyebrow={U.eyebrow} />}
      footer={<PrimaryAction href={R.episodes}>{U.cta}</PrimaryAction>}
    >
      <div className="flex flex-1 flex-col justify-center gap-7 text-center">
        <h1 className="text-[52px] font-extrabold leading-none">{U.title}</h1>
        <ul className="grid grid-cols-3 gap-3">
          {U.episodes.map((n) => (
            <li key={n}>
              <EpisodeTile ep={{ n, state: "open" }} big />
            </li>
          ))}
        </ul>
        <p className="text-[18px] text-j-muted-soft">{U.text}</p>
      </div>
      <PackLine art={<Bustina width={34} palette="mint" fill={U.pack.fill} />}>{U.pack.text}</PackLine>
    </FlowScreen>
  );
}
