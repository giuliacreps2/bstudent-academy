import { WatchScreen } from "@/components/version/WatchScreen";
import { METHOD_VIDEOS } from "@/lib/mvp/versionFlow";

// Versione 2 · Prima il metodo. ?v= apre uno dei video consigliati
export default async function VersionVideoPage({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  const video = METHOD_VIDEOS.find((m) => m.id === v) ?? METHOD_VIDEOS[0];
  // key: cambiando video si riparte da capo
  return <WatchScreen key={video.id} video={video} others={METHOD_VIDEOS.filter((m) => m !== video)} />;
}
