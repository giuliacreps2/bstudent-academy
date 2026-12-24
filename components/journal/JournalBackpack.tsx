"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Backpack } from "@/components/journal/Backpack";
import { Button } from "@/components/journal/Button";
import { Note } from "@/components/journal/Note";
import { logout } from "@/lib/auth";

/* =====================================================================
   Lo zaino (tavola 08): si apre dalla Home e dalla barra, con lo stesso dialog (BackpackDialog).
   - Chiuso: una nota con lo zaino disegnato, il titolo, il testo e «Apri lo zaino →».
     Anche il disegno dello zaino apre il dialog (solo col mouse o col dito: da tastiera c'è il bottone).
   - Aperto: dialog a tutto schermo, la Home sotto scurita e sfocata; dallo zaino escono
     il Diario e il Quaderno, che sono link. In alto c'è sempre «Io» (impostazioni), in fondo avatar ed esci.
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
  onOpen,
  children,
}: {
  href: string;
  emoji: string;
  name: string;
  hint: string;
  tilt: number;
  delay: number;
  onOpen: () => void;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onOpen}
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

/** Lo zaino aperto. `showAdminLink` arriva solo dalla barra */
export function BackpackDialog({
  open,
  onClose,
  firstName,
  showAdminLink = false,
}: {
  open: boolean;
  onClose: () => void;
  firstName: string;
  showAdminLink?: boolean;
}) {
  const id = useId();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function exit() {
    setBusy(true);
    try {
      await logout();
    } finally {
      router.replace("/");
      router.refresh();
    }
  }

  return (
    <Modal open={open} onClose={onClose} labelledBy={id}>
      <div className="pointer-events-none mx-auto flex min-h-full w-full max-w-[560px] flex-col px-4 pb-6 pt-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id={id} className="pointer-events-auto text-[28px] font-extrabold leading-tight">
            Cosa prendi?
          </h2>
          <CloseButton label="Chiudi lo zaino" onClick={onClose} />
        </div>

        {/* «Io» sta in alto, sempre visibile: altrimenti le impostazioni non si trovano. TODO: avatar scelto e abbonamento */}
        <Link
          href="/my/account"
          onClick={onClose}
          className="pointer-events-auto mt-5 flex min-h-16 items-center gap-4 rounded-j-note bg-j-note-solid px-4 py-3 hover:bg-j-note-solid-hover"
        >
          <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-j-lavender text-[24px]">
            🙂
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[17px] font-extrabold leading-tight">Io · {firstName}</span>
            <span className="text-[14px] text-j-on-night-muted">Impostazioni, account e privacy</span>
          </span>
          <span aria-hidden="true" className="text-[20px]">
            →
          </span>
        </Link>

        <div className="flex flex-1 flex-col items-center justify-end pt-8">
          <div className="relative z-10 -mb-14 flex items-end justify-center gap-3 sm:gap-8">
            <BackpackItem href="/my/diary" emoji="📔" name="Diario" hint="Decoralo come vuoi" tilt={-5} delay={60} onOpen={onClose}>
              <DiaryArt firstName={firstName} />
            </BackpackItem>
            <BackpackItem href="/my/notebook" emoji="📓" name="Quaderno" hint="Lezioni e appunti" tilt={4} delay={120} onOpen={onClose}>
              <BinderArt />
            </BackpackItem>
          </div>
          <Backpack open className="w-60 sm:w-72" />
        </div>

        <div className="pointer-events-auto mt-5 flex flex-wrap items-center justify-center gap-x-4">
          <Button href="/my/character" variant="tertiary" onClick={onClose}>
            <span aria-hidden="true">✨ </span>Avatar
          </Button>
          {showAdminLink && (
            <Button href="/admin" variant="tertiary" onClick={onClose}>
              <span aria-hidden="true">🛠️ </span>Admin
            </Button>
          )}
          <Button variant="tertiary" onClick={exit} disabled={busy} aria-busy={busy}>
            <span aria-hidden="true">👋 </span>
            {busy ? "Esco…" : "Esci"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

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
          <p className="text-[15px] leading-snug text-j-on-night-muted">Dentro ci sono il diario, il quaderno e le tue impostazioni.</p>
          <Button aria-haspopup="dialog" onClick={() => setOpen(true)} className="mt-1">
            Apri lo zaino <span aria-hidden="true">→</span>
          </Button>
        </div>
      </Note>

      <BackpackDialog open={open} onClose={close} firstName={firstName} />
    </>
  );
}
