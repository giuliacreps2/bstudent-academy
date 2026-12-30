"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PackButton } from "@/components/home/PackButton";
import { PackModal } from "@/components/home/PackModal";
import { Bustina } from "@/components/journal/Bustina";
import { flyTo } from "@/lib/flyTo";
import { usePacks } from "@/lib/homePacks";
import type { HomePacks } from "@/lib/mvp/home";

/* =====================================================================
   La bustina dopo una versione (Giulia, 30/12/2026), in /my/version/adesso.
   - Prima e seconda versione: PackFlight la mostra al centro, si colora di un pezzo e vola da sola nella barra in alto. Niente da chiudere.
   - Terza: è vinta, StepPackButton apre la finestra della Home per strapparla.
   Si vede una volta sola per versione. Con le animazioni disattivate la barra è già aggiornata.
   TODO (backend): il conto vero delle versioni, lo stesso della Home.
   ===================================================================== */

const TARGET_ID = "bustina-in-alto";

let seen = false;
const listeners = new Set<() => void>();
function setSeen(value: boolean) {
  seen = value;
  listeners.forEach((run) => run());
}
const subscribe = (run: () => void) => {
  listeners.add(run);
  return () => {
    listeners.delete(run);
  };
};
/** Già arrivata nella barra, o non deve volare */
const settled = () => seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Una nuova correzione: la prossima volta la bustina si colora di nuovo */
export const resetPackStep = () => setSeen(false);

/** packs: com'è la bustina dopo questa versione */
export function StepPackButton({ packs, trialActive }: { packs: HomePacks; trialActive: boolean }) {
  const { toOpen } = usePacks(packs);
  const won = packs.toOpen.length > 0;
  const arrived = useSyncExternalStore(subscribe, settled, () => false);
  const closed = useSyncExternalStore(
    subscribe,
    () => seen,
    () => true,
  );
  // Se torna qui dopo averla già aperta, la finestra non si ripresenta
  const [alreadyOpened] = useState(toOpen.length === 0);

  return (
    <>
      <span id={TARGET_ID} className="shrink-0">
        <PackButton packs={won || arrived ? packs : { ...packs, done: packs.done - 1 }} trialActive={trialActive} grows />
      </span>
      {won && !alreadyOpened && <PackModal open={!closed} onClose={() => setSeen(true)} packs={packs} trialActive={trialActive} />}
    </>
  );
}

export function PackFlight({ packs }: { packs: HomePacks }) {
  const flying = useSyncExternalStore(
    subscribe,
    () => !settled(),
    () => false,
  );
  return flying && packs.toOpen.length === 0 ? <FlyingPack done={packs.done} total={packs.total} /> : null;
}

function FlyingPack({ done, total }: { done: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = document.querySelector(`#${TARGET_ID} button > span`);
    if (!ref.current || !target) return;
    // Prima si colora, poi vola e la pagina torna chiara
    const timing = { delay: 1250, duration: 900 };
    const clear = veil.current?.animate([{ opacity: 1 }, { opacity: 0 }], { ...timing, fill: "forwards" });
    const stop = flyTo(ref.current, target, { ...timing, size: 34, lift: { scale: 0.9, rotate: -6 }, onArrive: () => setSeen(true) });
    return () => {
      clear?.cancel();
      stop();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center transition-opacity duration-300 starting:opacity-0"
    >
      <div ref={veil} className="absolute inset-0 bg-j-night/70" />
      <div ref={ref} className="relative">
        {/* La parte grigia è trasparente: sotto non si deve leggere la pagina */}
        <span className="absolute inset-x-[5%] inset-y-[4%] bg-j-night" />
        <Bustina width={170} palette="coral" fill={done / total} fillFrom={(done - 1) / total} fillDelay={300} />
      </div>
    </div>
  );
}
