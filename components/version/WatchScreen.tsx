"use client";

import { FlowTitle, COLS_4_2, DarkCard, Label, PrimaryAction } from "@/components/flow/Flow";
import { VideoPlayer, usePlayback } from "@/components/flow/VideoPlayer";
import { THIN_COVER, ThinCard } from "@/components/version/ThinCard";
import { BoardScene, EmojiCover } from "@/components/version/VideoScenes";
import { FLOW_ROUTES as R, WATCH, type MethodVideo } from "@/lib/mvp/versionFlow";

/* =====================================================================
   Versione 2 · Il video del metodo, come la pagina di un video su YouTube: video a sinistra (2/3), sotto titolo,
   bottone e trascrizione; a destra i video consigliati, che si aprono nella stessa pagina (?v=).
   ===================================================================== */

export function WatchScreen({ video, others }: { video: MethodVideo; others: MethodVideo[] }) {
  const p = usePlayback(video.seconds);
  const lines = video.transcript ?? [];
  const line = lines.findLastIndex((l) => l.at <= p.time);

  return (
    <div className="@container">
      <div className={`${COLS_4_2} items-start`}>
        <div className="flex flex-col gap-6 md:gap-8">
          <VideoPlayer
            title={video.title}
            playback={p}
            caption={lines[line]?.text}
            cover={<EmojiCover emoji={video.emoji} color={video.color} />}
            // Lavagna finta: la frase col verbo cerchiato quando se ne parla
            scene={lines.length ? <BoardScene verb={line === 1} /> : <EmojiCover emoji={video.emoji} color={video.color} />}
          />
          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <FlowTitle lead={video.subtitle}>{video.title}</FlowTitle>
            <PrimaryAction href={R.context} arrow>
              {WATCH.cta}
            </PrimaryAction>
          </div>
          {lines.length > 0 && (
            <DarkCard as="section" className="flex flex-col gap-4 p-6 md:p-7">
              <Label>{WATCH.transcript}</Label>
              <ol className="flex flex-col gap-2">
                {lines.map((l, i) => {
                  const now = p.started && i === line;
                  return (
                    <li key={l.at}>
                      {/* Toccando una frase il video va lì */}
                      <button
                        type="button"
                        aria-current={now ? "true" : undefined}
                        onClick={() => p.seek(l.at)}
                        className={`-mx-2 w-[calc(100%+16px)] cursor-pointer rounded-j-tag px-2 py-2 text-left text-[17px] leading-snug hover:bg-white/5 ${
                          now ? "bg-white/8 font-bold" : "text-j-on-night-muted"
                        }`}
                      >
                        {l.text}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </DarkCard>
          )}
        </div>

        <section aria-labelledby="video-consigliati" className="max-md:mt-6">
          <h2 id="video-consigliati" className="text-[22px] font-extrabold leading-tight">
            {WATCH.others}
          </h2>
          <ul className="mt-5 flex flex-col gap-5">
            {others.map((v) => (
              <li key={v.id}>
                <ThinCard
                  href={`${R.video}?v=${v.id}`}
                  title={v.title}
                  text={v.subtitle}
                  video
                  cover={
                    <span aria-hidden="true" className={`${THIN_COVER} flex items-center justify-center text-[44px] leading-none!`} style={{ background: v.color }}>
                      {v.emoji}
                    </span>
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
