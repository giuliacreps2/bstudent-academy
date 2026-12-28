import { Bustina } from "@/components/journal/Bustina";
import { Button } from "@/components/journal/Button";
import type { HomePacks } from "@/lib/mvp/home";

/* =====================================================================
   Le bustine di figurine della Home (home-computer-icone, home-telefono-icone, 28/12/2026).
   Una colonna: card a sé sotto lo zaino. Due colonne (@min-[860px]/home): parte bassa della card dello zaino,
   dopo una riga, e la prossima bustina va sotto.
   ===================================================================== */

const FIRST = "La prima arriva dopo 3 versioni.";

export function JPacks({ packs }: { packs: HomePacks }) {
  const some = packs.toOpen > 0;
  return (
    <section
      aria-labelledby="bustine"
      className="grid min-h-[152px] grid-cols-[132px_minmax(0,1fr)] items-center gap-x-4 rounded-j-note bg-j-note p-4 text-j-on-night @min-[860px]/home:mx-6 @min-[860px]/home:min-h-0 @min-[860px]/home:grid-cols-[auto_minmax(0,1fr)] @min-[860px]/home:gap-x-3.5 @min-[860px]/home:rounded-none @min-[860px]/home:border-t @min-[860px]/home:border-j-hairline @min-[860px]/home:bg-transparent @min-[860px]/home:px-0 @min-[860px]/home:pb-4 @min-[860px]/home:pt-4"
    >
      <span aria-hidden="true" className="flex justify-center gap-2 [filter:drop-shadow(0_8px_12px_rgba(0,0,0,0.35))]">
        <Bustina width={61} palette="coral" fill={some ? 1 : 0} className="-rotate-[7deg]" />
        <Bustina width={61} palette="mint" fill={some ? 1 : 0} className="rotate-[6deg]" />
      </span>
      <div className="flex min-w-0 flex-col items-start">
        <h2 id="bustine" className="text-[18px] font-extrabold leading-tight @min-[860px]/home:text-[17px] @min-[860px]/home:leading-[1.25]">
          {some ? `${packs.toOpen} ${packs.toOpen === 1 ? "bustina" : "bustine"} da aprire` : "Le tue figurine"}
        </h2>
        <p className="mt-1 text-[15px] leading-[1.3] text-j-on-night-muted @min-[860px]/home:hidden">{packs.next ? `Prossima: ${packs.next}` : FIRST}</p>
        <Button
          href="/my/diary"
          variant="secondary"
          className="mt-2.5 !min-h-11 !bg-j-control !px-5 @min-[860px]/home:!px-6 hover:!bg-j-control-hover"
        >
          {some ? "Apri" : "Guarda"}
          <span className="sr-only">{some ? " le bustine" : " le figurine"}</span>
        </Button>
      </div>
      <p className="col-span-2 mt-2.5 hidden text-[14px] font-semibold text-j-on-night-muted @min-[860px]/home:block">
        {packs.next ? `Prossima bustina: ${packs.next}` : FIRST}
      </p>
    </section>
  );
}
