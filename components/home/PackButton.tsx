"use client";

import { useState } from "react";
import { PackModal } from "@/components/home/PackModal";
import { Bustina } from "@/components/journal/Bustina";
import { usePacks } from "@/lib/homePacks";
import type { HomePacks } from "@/lib/mvp/home";

/**
 * In alto nella Home: quanto manca alla prossima bustina, senza scorrere. Una da aprire vince sul conto.
 * Sul telefono si vede solo l'immagine: il testo resta per chi usa lo screen reader.
 */
export function PackButton({
  packs,
  trialActive,
  grows = false,
}: {
  packs: HomePacks;
  trialActive: boolean;
  /** Quando il conto cambia il colore sale (dopo una versione) */
  grows?: boolean;
}) {
  const { toOpen, first, palette } = usePacks(packs);
  const [open, setOpen] = useState(false);
  const ready = toOpen.length > 0;

  let text: [string, string?];
  if (ready) text = toOpen.length === 1 ? ["Aprila!"] : [`${toOpen.length} da`, "aprire"];
  else if (first) text = ["La tua prima", "bustina"];
  else text = [`${packs.done} su ${packs.total}`, "versioni"];

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={`inline-flex min-h-[60px] shrink-0 cursor-pointer items-center gap-2.5 rounded-j-note px-3 py-1.5 text-left text-[15px] font-bold leading-[1.2] transition-colors motion-reduce:transition-none ${
          ready ? "bg-j-photocopy text-j-ink shadow-[0_0_26px_4px_rgba(255,228,150,0.45)] hover:bg-white" : "bg-j-note text-j-on-night hover:bg-j-note-solid"
        } md:pr-4`}
      >
        <Bustina
          width={34}
          palette={palette(0)}
          fill={ready ? 1 : packs.done / packs.total}
          fillFrom={grows && !ready ? packs.done / packs.total : undefined}
          className={ready ? "-rotate-6" : ""}
        />
        <span className="max-md:sr-only">
          {text[0]}
          {text[1] && <span className="block"> {text[1]}</span>}
        </span>
      </button>
      <PackModal open={open} onClose={() => setOpen(false)} packs={packs} trialActive={trialActive} />
    </>
  );
}
