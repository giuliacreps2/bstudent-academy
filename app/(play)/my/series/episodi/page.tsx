import { EpisodeScene } from "@/components/series-mvp/EpisodeScene";
import { EPISODES, GRID_EP4, SCENE, SERIES_ROUTES as R } from "@/lib/mvp/serie";

// Serie 6a · Tasto «Episodi» (mockup serie/09-Serie-6a-Episodi): l'elenco aperto sopra l'episodio 4
export default function SeriesEpisodesPage() {
  return <EpisodeScene ep={EPISODES.ep4} open sheet={{ close: R.unlocked }} grid={GRID_EP4} gridNote={SCENE.unlockNext} gridNoteAfter={2} />;
}
