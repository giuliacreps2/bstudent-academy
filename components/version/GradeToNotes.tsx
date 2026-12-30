"use client";

import { NotebookTabs } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { flyTo } from "@/lib/flyTo";
import { GRADE, NOTES } from "@/lib/mvp/versionFlow";

/* =====================================================================
   Il voto va in Appunti (Giulia, 30/12/2026), in /my/version/voto.
   - NotesButton: l'icona di Appunti nella barra in alto, anche in /my/version/adesso. Quando il voto è arrivato ha il pallino giallo.
   - GradeFlight: appena si arriva una copia del post-it si stacca, vola nell'icona e la fa rimbalzare. Il post-it vero resta dov'è.
   Si vede una volta sola per correzione: tornando dalla griglia il voto è già in Appunti. Con le animazioni disattivate c'è subito il pallino.
   TODO (backend): per ora è solo grafica, in Appunti la versione non c'è ancora.
   ===================================================================== */

const ICON_ID = "icona-appunti";

let saved = false;
const listeners = new Set<() => void>();
function setSaved(value: boolean) {
  saved = value;
  listeners.forEach((run) => run());
}
const subscribe = (run: () => void) => {
  listeners.add(run);
  return () => {
    listeners.delete(run);
  };
};

/** Una nuova correzione: il prossimo voto vola di nuovo */
export const resetGradeFlight = () => setSaved(false);

export function NotesButton() {
  const arrived = useSyncExternalStore(
    subscribe,
    () => saved,
    () => false,
  );
  return (
    <Link
      id={ICON_ID}
      href={NOTES.href}
      aria-label={arrived ? `${NOTES.label}, c'è il tuo voto` : NOTES.label}
      className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-j-note text-j-on-night transition-colors hover:bg-j-note-solid motion-reduce:transition-none"
    >
      <NotebookTabs aria-hidden="true" size={22} strokeWidth={2.25} />
      {arrived && <span aria-hidden="true" className="absolute right-2 top-2 size-3 rounded-full border-2 border-j-night bg-j-postit" />}
    </Link>
  );
}

/** Dentro un contenitore `relative` grande come il post-it */
export function GradeFlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const copy = ref.current;
    const icon = document.getElementById(ICON_ID);
    if (saved || !copy || !icon) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSaved(true);
      return;
    }
    return flyTo(copy, icon, { size: 24, lift: { scale: 0.6, rotate: -6 }, onArrive: () => setSaved(true) });
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 top-3 z-[60] flex items-center justify-center rounded-[6px_6px_22px_6px] bg-j-postit text-[130px] font-extrabold leading-none! tracking-[-0.03em]! text-j-ink opacity-0 shadow-j-postit"
    >
      {GRADE.value}
    </div>
  );
}
