"use client";

import { Bustina } from "@/components/journal/Bustina";
import { Button } from "@/components/journal/Button";
import { TinBox } from "@/components/journal/TinBox";
import { HOME_LINKS } from "@/lib/home-links";
import { usePacks } from "@/lib/homePacks";
import type { HomePacks } from "@/lib/mvp/home";

/* =====================================================================
   «La tua collezione»: quello che ha già trovato, nella scatola di latta (28/12/2026).
   Quanto manca alla prossima bustina sta in alto (components/home/PackButton): aprirne una cambia anche questa.
   Una colonna: card a sé sotto lo zaino. Due colonne (@min-[860px]/home): parte bassa della card dello zaino, dopo una riga.
   ===================================================================== */

export function JPacks({ packs }: { packs: HomePacks }) {
  const { toOpen, found, palette } = usePacks(packs);
  const last = found.at(-1);
  const count = found.length;
  return (
    <section
      aria-labelledby="collezione"
      className="grid min-h-[152px] grid-cols-[132px_minmax(0,1fr)] items-center gap-x-4 rounded-j-note bg-j-note p-4 text-j-on-night @min-[860px]/home:mx-6 @min-[860px]/home:min-h-0 @min-[860px]/home:rounded-none @min-[860px]/home:border-t @min-[860px]/home:border-j-hairline @min-[860px]/home:bg-transparent @min-[860px]/home:px-0 @min-[860px]/home:py-5"
    >
      <TinBox>
        {toOpen.length > 0 && <Bustina width={42} palette={palette(0)} className="!absolute left-[21px] top-0 -rotate-[8deg]" />}
        {toOpen.length > 1 && <Bustina width={42} palette={palette(1)} className="!absolute right-[21px] top-0 rotate-[8deg]" />}
        {last && (
          <span className={`j-sticker absolute inset-x-0 top-[18px] text-center text-[36px] leading-none ${toOpen.length === 1 ? "translate-x-6" : ""}`}>
            {last.emoji}
          </span>
        )}
      </TinBox>
      <div className="flex min-w-0 flex-col items-start">
        <h2 id="collezione" className="text-[18px] font-extrabold leading-tight">
          La tua collezione
        </h2>
        <p className="mt-1 text-[15px] leading-[1.3] text-j-on-night-muted">
          {count === 0 ? "Qui finiscono gli sticker che trovi" : `${count} sticker ${count === 1 ? "trovato" : "trovati"}`}
        </p>
        <Button href={HOME_LINKS.diary} variant="secondary" className="mt-2.5 !min-h-11 !bg-j-control !px-6 hover:!bg-j-control-hover">
          Vai<span className="sr-only"> al Diario</span>
        </Button>
      </div>
    </section>
  );
}
