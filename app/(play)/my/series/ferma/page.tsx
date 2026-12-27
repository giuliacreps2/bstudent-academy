import { PrimaryAction } from "@/components/flow/Flow";
import { EpisodeScene } from "@/components/series-mvp/EpisodeScene";
import { EPISODES, SCENE, SERIES_ROUTES as R } from "@/lib/mvp/serie";

// Serie 2b · Finisce un episodio (mockup serie/03-Serie-2b-Ferma): a fine episodio c'è solo questo tasto
export default function SeriesEndedPage() {
  return <EpisodeScene ep={EPISODES.ep2} bottom={<PrimaryAction href={R.episode}>{SCENE.next}</PrimaryAction>} />;
}
