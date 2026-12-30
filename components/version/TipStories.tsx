"use client";

import { Play } from "lucide-react";
import { useId, useState } from "react";
import { StepBar } from "@/components/flow/Flow";
import { usePlayback } from "@/components/flow/VideoPlayer";
import { CloseButton, Modal } from "@/components/journal/Modal";
import { Prof } from "@/components/journal/Prof";
import type { TipVideo } from "@/lib/mvp/versionFlow";

/* =====================================================================
   I consigli di «Traduce» e «Rilegge» (Giulia, 30/12/2026): tondi come le storie in evidenza di Instagram. Visti, il bordo si spegne.
   Ognuno apre un video in verticale: sul telefono a tutto schermo, da computer in una finestra come quella delle bustine.
   Un tocco ferma e riparte. TODO: il video vero al posto del fondo colorato (per ora il tempo scorre per finta).
   ===================================================================== */

export function TipStories({
  tips,
  open,
  onOpen,
}: {
  tips: TipVideo[];
  /** Il consiglio che sta guardando */ open: TipVideo | null;
  onOpen: (tip: TipVideo | null) => void;
}) {
  const [seen, setSeen] = useState<string[]>([]);
  return (
    <>
      <ul aria-label="Consigli" className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:flex-col md:items-center">
        {tips.map((tip) => (
          <li key={tip.id}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Consiglio: ${tip.title}`}
              onClick={() => {
                onOpen(tip);
                setSeen((all) => [...all, tip.id]);
              }}
              className="group flex min-w-[84px] cursor-pointer flex-col items-center gap-1.5 rounded-j-control"
            >
              <span className={`rounded-full border-[3px] p-[3px] ${seen.includes(tip.id) ? "border-white/25" : "border-j-latin"}`}>
                <span
                  aria-hidden="true"
                  style={{ background: tip.color }}
                  className="flex size-14 items-center justify-center rounded-full text-[26px] leading-none! transition-transform group-hover:scale-105 motion-reduce:transition-none md:size-12 md:text-[22px]"
                >
                  {tip.emoji}
                </span>
              </span>
              <span className="text-[13px] font-bold leading-tight! tracking-normal!">{tip.label}</span>
            </button>
          </li>
        ))}
      </ul>
      {open && <TipVideoDialog tip={open} onClose={() => onOpen(null)} />}
    </>
  );
}

function TipVideoDialog({ tip, onClose }: { tip: TipVideo; onClose: () => void }) {
  const id = useId();
  const p = usePlayback(tip.seconds, true);
  return (
    // h-full e w-full: col testo grande («Aa») le misure dello schermo uscirebbero dal bordo
    <Modal open onClose={onClose} labelledBy={id} className="!h-full !w-full">
      <div className="pointer-events-none relative mx-auto flex h-full w-full max-w-[560px] flex-col items-center md:px-4 md:pb-8 md:pt-6">
        <div className="z-10 flex w-full justify-end max-md:absolute max-md:right-4 max-md:top-7">
          <CloseButton label="Chiudi" onClick={onClose} />
        </div>
        <div
          style={{ background: tip.color }}
          className="pointer-events-auto relative min-h-0 w-full flex-1 overflow-hidden text-j-ink md:my-auto md:aspect-[9/16] md:max-h-[720px] md:w-auto md:rounded-j-sheet"
        >
          <div className="absolute inset-0 flex flex-col px-6 pb-10 pt-24">
            <h2 id={id} className="text-[28px] font-extrabold leading-tight">
              {tip.title}
            </h2>
            <p className="mt-2 text-[17px] leading-normal">{tip.text}</p>
            <div aria-hidden="true" className="mt-auto flex items-end justify-between">
              <span className="text-[88px] leading-none!">{tip.emoji}</span>
              <Prof size={128} />
            </div>
          </div>
          <button
            type="button"
            aria-label={p.playing ? "Pausa" : "Riproduci"}
            onClick={() => p.play(!p.playing)}
            className="absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:-outline-offset-4"
          >
            {!p.playing && (
              <span className="flex size-16 items-center justify-center rounded-full bg-j-night/85 text-j-on-night">
                <Play aria-hidden="true" size={30} fill="currentColor" className="ml-1" />
              </span>
            )}
          </button>
          <div className="pointer-events-none absolute inset-x-3 top-3 rounded-full bg-j-night/45">
            <StepBar thin value={Math.floor(p.time)} max={p.seconds} label="Punto del video" />
          </div>
        </div>
      </div>
    </Modal>
  );
}
