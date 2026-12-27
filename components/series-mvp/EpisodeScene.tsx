import Link from "next/link";
import type { ReactNode } from "react";
import { RoundButton } from "@/components/flow/Flow";
import { CampScene } from "@/components/journal/CampScene";
import { EpisodeGrid } from "@/components/series-mvp/EpisodeGrid";
import { COVER, GRID_EP3, SCENE, SERIES, SERIES_ROUTES as R, type Episode, type EpisodeScene as Scene } from "@/lib/mvp/serie";

/* =====================================================================
   L'episodio, un video verticale (Serie 2, 2b, 6a; da computer la schermata «Serie · computer»).
   - Telefono: il video occupa tutto lo schermo; in alto la barra, ✕, titolo e «☰ Episodi»;
     in basso la parola nuova (acies) o il bottone. `sheet`: l'elenco degli episodi aperto sopra il video.
   - Da 1024px: titolo a sinistra, il video in mezzo con pausa e barra, «Tutti gli episodi» a destra.
   Il video vero non c'è ancora: al suo posto il disegno del campo (provvisorio come nei mockup).
   ===================================================================== */

function Word({ word, big = true }: { word: NonNullable<Scene["word"]>; big?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p lang="la" className={`font-extrabold leading-none ${big ? "text-[72px]" : "text-[54px]"}`}>
        {word.latin}
      </p>
      <p className={`font-bold ${big ? "text-[24px]" : "text-[19px]"}`}>{word.meaning}</p>
    </div>
  );
}

export function EpisodeScene({
  ep,
  open = false,
  bottom,
  sheet,
  grid = GRID_EP3,
  gridNote = COVER.unlock,
  gridNoteAfter = 1,
}: {
  ep: Scene;
  /** La porta aperta (episodi dal 4) */
  open?: boolean;
  /** In fondo al video, al posto della parola */
  bottom?: ReactNode;
  /** L'elenco degli episodi aperto (Serie 6a); il ✕ dell'elenco porta qui */
  sheet?: { close: string };
  grid?: Episode[];
  gridNote?: string;
  gridNoteAfter?: number;
}) {
  const sub = `${SERIES.title} · episodio ${ep.n} di ${SERIES.total}`;
  const list = <EpisodeGrid episodes={grid} note={gridNote} noteAfter={gridNoteAfter} />;
  return (
    <>
      {/* Telefono e tablet */}
      <div className="fixed inset-0 z-10 overflow-hidden bg-j-night lg:hidden">
        <CampScene open={open} className="absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(rgba(16,10,34,.72)_0,transparent_170px,transparent_52%,rgba(16,10,34,.92)_88%)]"
        />
        <div className="relative mx-auto flex h-full max-w-[560px] flex-col">
          <header className="flex flex-col gap-3.5 px-4 pt-4">
            <span
              role="progressbar"
              aria-label="Avanzamento dell’episodio"
              aria-valuenow={Math.round(ep.progress * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
              className="block h-[5px] overflow-hidden rounded-full bg-white/35"
            >
              <span className="block h-full rounded-full bg-[#fff]" style={{ width: `${ep.progress * 100}%` }} />
            </span>
            <div className="flex items-center gap-3.5">
              <RoundButton kind="close" label="Chiudi il video" href={R.cover} />
              <div className="min-w-0 flex-1">
                <h1 className="text-[17px] font-extrabold leading-tight">{ep.title}</h1>
                <p className="text-[14px]">{sub}</p>
              </div>
              <Link
                href={R.episodes}
                className="flex min-h-11 items-center rounded-full bg-j-control px-4 text-[15px] font-bold text-white no-underline hover:bg-j-control-hover"
              >
                {SCENE.episodes}
              </Link>
            </div>
          </header>
          <div className="mt-auto flex flex-col px-5 pb-8">{bottom ?? (ep.word && <Word word={ep.word} />)}</div>
        </div>
        {sheet && (
          <div className="absolute inset-0 flex items-end bg-[rgba(10,6,24,.5)]">
            <section aria-label="Tutti gli episodi" className="mx-auto flex w-full max-w-[560px] flex-col gap-5 rounded-t-[32px] bg-j-note-solid px-[18px] pb-8 pt-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[26px] font-extrabold">{SERIES.title}</h2>
                <RoundButton kind="close" label="Chiudi l’elenco" href={sheet.close} />
              </div>
              {list}
            </section>
          </div>
        )}
      </div>

      {/* Computer */}
      <div className="hidden min-h-[calc(100dvh-5rem)] grid-cols-[1fr_430px_1fr] items-center gap-12 lg:grid">
        <div className="flex flex-col gap-3">
          <RoundButton kind="close" label="Chiudi il video" href={R.cover} />
          <p className="mt-4 text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-muted-soft">{sub}</p>
          <h1 className="text-[34px] font-extrabold leading-tight">{ep.title}</h1>
          {ep.lead && <p className="text-[17px] leading-snug text-j-muted-soft">{ep.lead}</p>}
        </div>
        <div className="relative h-[764px] max-h-[calc(100dvh-6rem)] overflow-hidden rounded-[32px] shadow-[0_30px_60px_rgba(0,0,0,.45)]">
          <CampScene open={open} className="absolute inset-0" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(transparent_55%,rgba(16,10,34,.9)_92%)]" />
          <div className="absolute inset-x-6 bottom-6 flex flex-col gap-5">
            {bottom ?? (ep.word && <Word word={ep.word} big={false} />)}
            <div className="flex items-center gap-4">
              {/* TODO: il video vero; per ora il tasto non fa niente */}
              <button type="button" aria-label="Metti in pausa" className="flex size-[52px] items-center justify-center rounded-full bg-[#fff] text-[18px] font-extrabold text-j-night">
                ❚❚
              </button>
              <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-white/35">
                <span className="block h-full rounded-full bg-[#fff]" style={{ width: `${ep.progress * 100}%` }} />
              </span>
            </div>
          </div>
        </div>
        <section aria-labelledby="tutti" className="flex flex-col gap-3.5">
          <h2 id="tutti" className="text-[19px] font-extrabold">
            {SCENE.all}
          </h2>
          {list}
        </section>
      </div>
    </>
  );
}
