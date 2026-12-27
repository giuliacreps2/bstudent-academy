import { Button } from "@/components/journal/Button";
import { CampScene } from "@/components/journal/CampScene";
import { StepBar } from "@/components/flow/Flow";
import { EpisodeGrid } from "@/components/series-mvp/EpisodeGrid";
import { COVER, GRID_EP3, SERIES, SERIES_ROUTES as R } from "@/lib/mvp/serie";

// Serie 1 · La copertina (mockup serie/01-Serie-1-Stagione): la serie, a che episodio è, un solo bottone.
// Sul telefono il disegno arriva fino ai bordi; da tablet sta in una card.
export default function SeriesPage() {
  return (
    <div className="mx-auto flex max-w-[560px] flex-col gap-5">
      <div className="relative -mx-4 -mt-8 h-[560px] overflow-hidden md:mx-0 md:mt-0 md:rounded-[32px]">
        <CampScene className="absolute inset-0" label="La copertina di Battaglie: il campo romano di notte. Disegno provvisorio" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(16,10,34,.35),transparent_30%,transparent_45%,#17112D_96%)]"
        />
      </div>
      <div className="relative -mt-[230px] flex flex-col gap-[18px]">
        <div className="flex flex-col gap-1">
          <h1 className="text-[58px] font-extrabold leading-none tracking-[-0.02em]">{SERIES.title}</h1>
          <p className="text-[17px]">{SERIES.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <p className="shrink-0 text-[15px] font-bold">{COVER.progress}</p>
          <div className="flex-1">
            <StepBar value={COVER.value} max={SERIES.total} label={COVER.progress} />
          </div>
        </div>
        <Button href={R.episode} block className="min-h-[52px] text-[17px]">
          {COVER.cta}
        </Button>
      </div>
      <EpisodeGrid episodes={GRID_EP3} note={COVER.unlock} noteAfter={1} />
    </div>
  );
}
