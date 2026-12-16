"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Backpack } from "@/components/journal/Backpack";
import { Button } from "@/components/journal/Button";
import { Note } from "@/components/journal/Note";

/* =====================================================================
   Lo zaino della Home (tavola 08).
   - Chiuso: una nota con lo zaino disegnato, il titolo, il testo e «Apri lo zaino →».
     Anche il disegno dello zaino apre il dialog (solo col mouse o col dito: da tastiera c'è il bottone).
   - Aperto: dialog a tutto schermo, la Home sotto scurita e sfocata; dallo zaino escono
     il Diario e il Quaderno, che sono link: Diario → I tuoi progressi, Quaderno → il Quaderno.
   Dialog nativo (showModal): Esc e ✕ chiudono, il focus resta dentro e torna al bottone
   che ha aperto, il tocco fuori chiude, la pagina sotto non scorre.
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
function Modal({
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

function CloseButton({ label, onClick }: { label: string; onClick: () => void }) {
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

/* ---------- Le copertine (decorative) ---------- */

const DIARY_STICKERS = ["🦉", "⭐", "🌸"];

/** Diario: copertina rosa con l'etichetta «Diario di [nome]», adesivi e washi */
function DiaryArt({ firstName }: { firstName: string }) {
  return (
    <span aria-hidden="true" className="relative block h-[138px] w-[106px] shrink-0">
      <span className="absolute inset-y-1 left-0 w-3 rounded-l-[8px] bg-[#d98fb2]" />
      <span className="absolute inset-0 left-1.5 rounded-[6px_14px_14px_6px] bg-j-italian shadow-[0_10px_22px_rgba(0,0,0,0.35)]" />
      <span className="j-washi absolute -left-1 -top-2 h-4 w-12 -rotate-6 rounded-[2px]" />
      <span className="absolute inset-x-3.5 top-[48px] rounded-[6px] bg-j-photocopy px-1 py-1.5 text-center text-j-ink">
        <span className="block text-[7px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">Diario di</span>
        <span className="block truncate text-[12px] font-extrabold leading-tight">{firstName}</span>
      </span>
      <span className="j-sticker absolute left-4 top-3 -rotate-6 text-[20px]">{DIARY_STICKERS[0]}</span>
      <span className="j-sticker absolute bottom-2.5 left-4 rotate-6 text-[18px]">{DIARY_STICKERS[1]}</span>
      <span className="j-sticker absolute bottom-2 right-2 -rotate-3 text-[18px]">{DIARY_STICKERS[2]}</span>
    </span>
  );
}

/** Quaderno: raccoglitore azzurro ad anelli, dorso scuro e divisori colorati sul lato */
function BinderArt() {
  return (
    <span aria-hidden="true" className="relative block h-[138px] w-[112px] shrink-0">
      {/* divisori che spuntano a destra */}
      <span className="absolute right-0 top-5 h-6 w-4 rounded-r-[5px] bg-j-greek" />
      <span className="absolute right-0 top-[52px] h-6 w-4 rounded-r-[5px] bg-j-italian" />
      <span className="absolute right-0 top-[84px] h-6 w-4 rounded-r-[5px] bg-j-highlight" />
      <span className="absolute inset-y-0 left-0 right-2.5 rounded-[6px_14px_14px_6px] bg-j-latin shadow-[0_10px_22px_rgba(0,0,0,0.35)]" />
      {/* dorso scuro con gli anelli */}
      <span className="absolute inset-y-0 left-0 w-5 rounded-l-[6px] bg-j-latin-ink" />
      {[22, 62, 102].map((top) => (
        <span key={top} className="absolute left-3 size-3.5 rounded-full border-[3px] border-[#d9dce6]" style={{ top }} />
      ))}
      <span className="absolute inset-x-8 right-5 top-[50px] rounded-[6px] bg-j-photocopy px-1 py-1.5 text-center text-[11px] font-extrabold uppercase tracking-[0.1em] text-j-ink">
        Appunti
      </span>
    </span>
  );
}

/** Uno dei due oggetti che escono dallo zaino: è un link */
function BackpackItem({
  href,
  emoji,
  name,
  hint,
  tilt,
  delay,
  children,
}: {
  href: string;
  emoji: string;
  name: string;
  hint: string;
  tilt: number;
  delay: number;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="j-rise pointer-events-auto flex w-[148px] flex-col items-center gap-2 rounded-j-note px-2 pb-1 pt-2 text-j-on-night hover:bg-white/5 sm:w-[170px]"
      style={{ transform: `rotate(${tilt}deg)`, ["--j-tilt" as string]: `${tilt}deg`, animationDelay: `${delay}ms` }}
    >
      <span className="flex flex-col items-center text-center">
        <span className="text-[18px] font-extrabold leading-tight">
          <span aria-hidden="true">{emoji}&nbsp;</span>
          {name}
        </span>
        <span className="text-[14px] text-j-on-night-muted">{hint}</span>
      </span>
      {children}
    </Link>
  );
}

/* ---------- Lo zaino ---------- */

export function JBackpack({ firstName }: { firstName: string }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Note labelId={`${id}-titolo`} className="flex items-center gap-4 md:gap-6">
        {/* Doppione del bottone per chi tocca il disegno: fuori dal Tab e nascosto agli screen reader */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setOpen(true)}
          className="shrink-0 cursor-pointer rounded-j-control transition-transform hover:-translate-y-0.5 motion-reduce:transition-none"
        >
          <Backpack className="w-24 sm:w-28" />
        </button>
        <div className="flex min-w-0 flex-col items-start gap-2">
          <h2 id={`${id}-titolo`} className="text-[20px] font-extrabold leading-tight">
            <span aria-hidden="true">🎒&nbsp;</span>Il tuo zaino
          </h2>
          <p className="text-[15px] leading-snug text-j-on-night-muted">Dentro ci sono il diario e il quaderno degli appunti.</p>
          <Button aria-haspopup="dialog" onClick={() => setOpen(true)} className="mt-1">
            Apri lo zaino <span aria-hidden="true">→</span>
          </Button>
        </div>
      </Note>

      <Modal open={open} onClose={close} labelledBy={`${id}-cosa`}>
        <div className="pointer-events-none mx-auto flex min-h-full w-full max-w-[560px] flex-col px-4 pb-8 pt-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id={`${id}-cosa`} className="pointer-events-auto text-[28px] font-extrabold leading-tight">
              Cosa prendi?
            </h2>
            <CloseButton label="Chiudi lo zaino" onClick={close} />
          </div>
          <div className="flex flex-1 flex-col items-center justify-end pt-8">
            <div className="relative z-10 -mb-14 flex items-end justify-center gap-3 sm:gap-8">
              <BackpackItem href="/my/progress" emoji="📔" name="Diario" hint="Decoralo come vuoi" tilt={-5} delay={60}>
                <DiaryArt firstName={firstName} />
              </BackpackItem>
              <BackpackItem href="/my/notebook" emoji="📓" name="Quaderno" hint="Lezioni viste e appunti" tilt={4} delay={120}>
                <BinderArt />
              </BackpackItem>
            </div>
            <Backpack open className="w-60 sm:w-72" />
          </div>
          <p className="pointer-events-auto mt-6 text-center text-[15px] text-j-on-night-muted">
            Tocca un quaderno per aprirlo · tocca fuori per chiudere
          </p>
        </div>
      </Modal>
    </>
  );
}
