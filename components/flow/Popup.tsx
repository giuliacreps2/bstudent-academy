"use client";

import { useId, type ReactNode } from "react";
import { CloseButton, Modal } from "@/components/journal/Modal";

/* =====================================================================
   Pop-up comune delle schermate dell'MVP, ricavato dal dialog dello zaino (components/journal/Modal):
   Esc e il tocco fuori chiudono, il focus resta dentro e torna a chi l'ha aperto.
   Fondo scurito senza sfocatura (mockup Versione 3d, «Meglio brutta che a metà»), nota scura
   #2A2440 con raggio 22 al centro; i bottoni li mette chi lo usa (children).
   ===================================================================== */

export function Popup({
  open,
  onClose,
  title,
  close = false,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** ✕ in alto a destra */
  close?: boolean;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} className="j-popup !h-full !w-full">
      <div className="pointer-events-none flex min-h-full items-center justify-center px-4 py-8">
        <div className="pointer-events-auto flex w-full max-w-[520px] flex-col gap-[22px] rounded-j-note bg-j-note-solid px-5 pb-5 pt-[26px] text-j-on-night">
          <div className="flex items-start justify-between gap-3">
            <h2 id={id} className="text-[28px] font-extrabold leading-tight">
              {title}
            </h2>
            {close && <CloseButton label="Chiudi" onClick={onClose} />}
          </div>
          {children}
        </div>
      </div>
    </Modal>
  );
}
