"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* =====================================================================
   Dialog modale comune, nato per lo zaino (components/journal/JournalBackpack).
   Dialog nativo (showModal): Esc e ✕ chiudono, il focus resta dentro e torna al bottone
   che ha aperto, il tocco fuori chiude, la pagina sotto non scorre.
   Lo usano lo zaino e il pop-up delle schermate dell'MVP (components/flow/Popup).
   ===================================================================== */

// Blocco dello scroll condiviso fra i dialog aperti uno sopra l'altro
let scrollLocks = 0;
function lockScroll() {
  if (scrollLocks++ === 0) document.documentElement.style.overflow = "hidden";
}
function unlockScroll() {
  if (--scrollLocks === 0) document.documentElement.style.overflow = "";
}

/** Dialog modale nativo: montato solo da aperto. Il tocco sul fondo (fuori dal contenuto) chiude. */
export function Modal({
  open,
  onClose,
  labelledBy,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!open || !dialog) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();
    lockScroll();
    return () => {
      if (dialog.open) dialog.close();
      unlockScroll();
      opener?.focus();
    };
  }, [open]);

  if (!open) return null;
  return (
    // Il click sul dialog stesso arriva solo dalle zone vuote (il contenuto ha pointer-events: none
    // tranne le parti che si toccano): è il «tocco fuori»; da tastiera si chiude con Esc o ✕.
    <dialog
      ref={ref}
      aria-modal="true"
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`j-dialog fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent p-0 text-j-on-night ${className}`}
    >
      {children}
    </dialog>
  );
}

export function CloseButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="pointer-events-auto flex size-11 shrink-0 items-center justify-center rounded-full bg-j-note-solid text-[20px] font-bold text-j-on-night hover:bg-j-note-solid-hover"
    >
      <span aria-hidden="true">✕</span>
    </button>
  );
}

