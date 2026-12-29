"use client";

import { useId, useState } from "react";
import { ReadingOptions } from "@/components/flow/ReadingOptions";
import { useDismiss } from "@/hooks/useDismiss";

/* =====================================================================
   Tasto «Aa», dove c'è da leggere (DECISIONI, «Per tutta l'app»): apre le preferenze di lettura,
   le stesse di Account → Accessibilità.
   Un menu sotto il tasto, su telefono e computer, come le notifiche: la pagina resta visibile e cambia mentre si sceglie.
   Sul telefono il menu è largo quanto la barra: chi contiene il tasto deve essere `relative`.
   ===================================================================== */

/** Da che parte del tasto si allinea il menu da 768px */
const MENU_ALIGN = {
  left: "md:left-0 md:right-auto",
  right: "md:left-auto md:right-0",
};

/** Lo sfondo è sempre quello delle icone vicine: lente e campanella nella barra in alto, ✕ negli esercizi */
const TONE = {
  bar: "bg-j-note hover:bg-j-note-solid",
  flow: "bg-j-control hover:bg-j-control-hover",
};

export function AaButton({ menu = "right", tone = "flow" }: { menu?: keyof typeof MENU_ALIGN; tone?: keyof typeof TONE }) {
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  return (
    <div ref={ref} className="shrink-0 md:relative">
      <button
        type="button"
        aria-label="Leggibilità"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
        className={`inline-flex min-h-12 min-w-12 cursor-pointer items-center justify-center rounded-full px-3 text-[17px] font-bold text-j-on-night ${
          open ? "bg-j-control-hover" : TONE[tone]
        }`}
      >
        Aa
      </button>

      {open && (
        <section
          id={menuId}
          aria-label="Leggibilità"
          className={`absolute inset-x-0 top-full z-30 mt-3 rounded-j-note border border-white/20 bg-j-night p-4 shadow-j-paper md:w-96 ${MENU_ALIGN[menu]}`}
        >
          <ul className="flex flex-col gap-3">
            <ReadingOptions />
          </ul>
        </section>
      )}
    </div>
  );
}
