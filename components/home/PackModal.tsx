"use client";

import { Lock } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Bustina, type BustinaPalette } from "@/components/journal/Bustina";
import { Button } from "@/components/journal/Button";
import { CloseButton, Modal } from "@/components/journal/Modal";
import { HOME_LINKS } from "@/lib/home-links";
import { openPack, usePacks } from "@/lib/homePacks";
import type { HomePacks, HomeSticker } from "@/lib/mvp/home";

/* =====================================================================
   La bustina, grande: si apre toccandola o trascinando la striscia, ed esce lo sticker.
   È lei la cosa da toccare: i bottoni sono piccoli, e «Apri» serve soprattutto alla tastiera.
   Se non ce n'è una da aprire, dice quanto manca. Movimenti in globals.css (.j-pack-*).
   Finché non è strappata resta da aprire: chiudere non cambia niente.
   ===================================================================== */

const PACK_WIDTH = 230;
/** Quanto si trascina per strappare tutta la striscia */
const TEAR_PX = 130;
/** Oltre questa parte la striscia si stacca anche se lascia */
const TEAR_ENOUGH = 0.55;
/** Sotto questi pixel non è un trascinamento, è un tocco */
const TAP_PX = 8;
/** Durata di j-pack-body-off, la più lunga */
const TEAR_MS = 900;

export function PackModal({
  open,
  onClose,
  packs,
  trialActive,
}: {
  open: boolean;
  onClose: () => void;
  packs: HomePacks;
  trialActive: boolean;
}) {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id}>
      <PackContent titleId={id} onClose={onClose} packs={packs} trialActive={trialActive} />
    </Modal>
  );
}

function PackContent({
  titleId,
  onClose,
  packs,
  trialActive,
}: {
  titleId: string;
  onClose: () => void;
  packs: HomePacks;
  trialActive: boolean;
}) {
  const { toOpen, first, palette } = usePacks(packs);
  /** Lo sticker appena uscito */
  const [out, setOut] = useState<HomeSticker | null>(null);
  /** La bustina strappata che vola via; null quando ha finito */
  const [torn, setTorn] = useState<{ palette: BustinaPalette; pull: number } | null>(null);
  const [pull, setPull] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const tap = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const inside = out ?? toOpen[0] ?? null;
  const closed = !out && toOpen.length > 0;
  const missing = packs.total - packs.done;

  // Il bottone appena premuto sparisce: il focus va sul titolo nuovo
  useEffect(() => {
    if (moved.current) title.current?.focus();
  }, [out]);

  useEffect(() => {
    if (!torn) return;
    const timer = setTimeout(() => setTorn(null), TEAR_MS);
    return () => clearTimeout(timer);
  }, [torn]);

  function tear(from: number) {
    start.current = null;
    moved.current = true;
    // Su iPhone non c'è
    if ("vibrate" in navigator) navigator.vibrate(40);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setTorn({ palette: palette(0), pull: from });
    setPull(0);
    setOut(toOpen[0]);
    openPack(packs.id);
  }

  const drag = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (!e.isPrimary || e.button !== 0) return;
      start.current = { x: e.clientX, y: e.clientY };
      tap.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: PointerEvent) => {
      if (!start.current) return;
      const dx = e.clientX - start.current.x;
      if (Math.hypot(dx, e.clientY - start.current.y) > TAP_PX) tap.current = false;
      if (tap.current) return;
      const next = Math.min(1, Math.abs(dx) / TEAR_PX);
      if (next === 1) tear(1);
      else setPull(next);
    },
    onPointerUp: () => {
      if (!start.current) return;
      start.current = null;
      if (tap.current || pull >= TEAR_ENOUGH) tear(pull);
      else setPull(0);
    },
    onPointerCancel: () => {
      start.current = null;
      setPull(0);
    },
  };

  let heading: string;
  let text: string;
  if (out) {
    heading = `Ecco ${out.name}!`;
    text = "È nella tua collezione.";
  } else if (closed) {
    heading = toOpen.length === 1 ? "Hai una bustina da aprire" : `Hai ${toOpen.length} bustine da aprire`;
    text = "Toccala, o strappa la striscia.";
  } else if (first) {
    heading = `La prima arriva dopo ${packs.total} versioni`;
    text = "A ogni versione si colora un pezzo.";
  } else {
    heading = missing === 1 ? "Ti manca 1 versione" : `Ti mancano ${missing} versioni`;
    text = "Poi questa bustina è tua.";
  }

  return (
    <div className="pointer-events-none mx-auto flex min-h-full w-full max-w-[560px] flex-col items-center px-4 pb-8 pt-6">
      <div className="flex w-full justify-end">
        <CloseButton label="Chiudi" onClick={onClose} />
      </div>

      <div className="my-auto flex w-full flex-col items-center py-4">
        {/* Prende i tocchi anche vuota: sul telefono il click arriva dopo che la bustina è sparita, e fuori di qui chiuderebbe la finestra */}
        <div className="pointer-events-auto relative flex h-[350px] w-[300px] items-center justify-center">
          {(closed || out) && (
            <span
              aria-hidden="true"
              className={`j-pack-light absolute -inset-4 bg-[radial-gradient(circle,rgba(220,205,242,0.45),transparent_66%)] ${out ? "" : "opacity-60"}`}
            />
          )}

          {inside && (out || pull > 0) && (
            <span
              key={inside.id}
              role={out ? "img" : undefined}
              aria-label={out ? out.name : undefined}
              aria-hidden={out ? undefined : true}
              // Mentre tira, lo sticker spunta dalla bustina
              style={out ? undefined : { transform: `translateY(${-40 - pull * 60}px) scale(0.7)` }}
              className={`absolute ${out && torn ? "j-pack-sticker" : ""}`}
            >
              <span className="j-sticker block -rotate-6 text-[140px] leading-none">{inside.emoji}</span>
            </span>
          )}

          {closed && (
            <div
              {...drag}
              data-held={pull > 0}
              data-pack=""
              style={{ "--pull": pull } as CSSProperties}
              className="j-pack pointer-events-auto absolute -rotate-3 cursor-pointer touch-none select-none"
            >
              <Bustina width={PACK_WIDTH} palette={palette(0)} top="j-pack-top" />
            </div>
          )}
          {torn && (
            <div aria-hidden="true" style={{ "--pull": torn.pull } as CSSProperties} className="absolute -rotate-3">
              <Bustina width={PACK_WIDTH} palette={torn.palette} top="j-pack-top j-pack-top-off" body="j-pack-body-off" />
            </div>
          )}
          {!closed && !out && <Bustina width={PACK_WIDTH} palette={palette(0)} fill={packs.done / packs.total} className="-rotate-3" />}
        </div>

        <h2
          id={titleId}
          ref={title}
          tabIndex={-1}
          className="pointer-events-auto mt-4 text-balance text-center text-[28px] font-extrabold leading-tight !outline-none"
        >
          {heading}
        </h2>
        <p className="pointer-events-auto mt-2 text-balance text-center text-[17px] text-j-on-night-muted">{text}</p>

        <div className="pointer-events-auto mt-4 flex flex-col items-center gap-2">
          {out ? (
            <>
              <Button href={HOME_LINKS.diary}>
                Vai al Diario <span aria-hidden="true">→</span>
              </Button>
              {toOpen.length > 0 && (
                <Button variant="secondary" onClick={() => setOut(null)}>
                  Apri la prossima
                </Button>
              )}
            </>
          ) : closed ? (
            <Button variant="tertiary" className="font-semibold underline underline-offset-4" onClick={() => tear(0)}>
              Apri
            </Button>
          ) : trialActive ? (
            <Button href={HOME_LINKS.version}>
              Fai una versione <span aria-hidden="true">→</span>
            </Button>
          ) : (
            <p className="flex min-h-12 items-center justify-center gap-2 text-[15px] font-bold">
              <Lock aria-hidden="true" size={17} /> Si apre con la prova
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
