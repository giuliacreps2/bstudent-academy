import { EpisodeScene } from "@/components/series-mvp/EpisodeScene";
import { EPISODES } from "@/lib/mvp/serie";

// Serie 2 · La parola esce nel video (mockup serie/02-Serie-2-Scena); da computer serie/14-Serie-Computer
export default function SeriesEpisodePage() {
  return <EpisodeScene ep={EPISODES.ep3} />;
}
