"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Backpack } from "@/components/journal/Backpack";
import { Button } from "@/components/journal/Button";
import { Highlight } from "@/components/journal/Highlight";
import { Note } from "@/components/journal/Note";
import { subjectColor } from "@/components/journal/subject";
import type { BackpackLesson, BackpackSubject } from "@/types/home";

/* =====================================================================
   Lo zaino della Home (tavola 08).
   - Chiuso: una nota con lo zaino disegnato, il titolo, il testo e «Apri lo zaino ↗».
   - Aperto: dialog a tutto schermo, la Home sotto scurita e sfocata; dallo zaino escono
     il Diario e il Quaderno, che sono bottoni.
   - Diario e Quaderno si aprono come pannelli dal basso, sopra lo zaino.
   Dialog nativi (showModal): Esc e ✕ chiudono, il focus resta dentro e torna al bottone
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

function CloseButton({ label, onClick, onPaper = false }: { label: string; onClick: () => void; onPaper?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`pointer-events-auto flex size-11 shrink-0 items-center justify-center rounded-full text-[20px] font-bold ${
        onPaper ? "bg-j-paper-sunk text-j-ink hover:bg-[#e2d8c4]" : "bg-j-note-solid text-j-on-night hover:bg-j-note-solid-hover"
      }`}
    >
      <span aria-hidden="true">✕</span>
    </button>
  );
}

/* ---------- Le copertine (decorative) ---------- */

const DIARY_STICKERS = ["🦉", "⭐", "🌸"];

/** Diario: copertina rosa con l'etichetta «Diario di [nome]», adesivi e washi */
function DiaryArt({ firstName, size = "sm" }: { firstName: string; size?: "sm" | "lg" }) {
  const lg = size === "lg";
  return (
    <span aria-hidden="true" className={`relative block shrink-0 ${lg ? "h-[300px] w-[230px]" : "h-[138px] w-[106px]"}`}>
      <span className={`absolute inset-y-1 left-0 rounded-l-[8px] bg-[#d98fb2] ${lg ? "w-6" : "w-3"}`} />
      <span className="absolute inset-0 left-1.5 rounded-[6px_14px_14px_6px] bg-j-italian shadow-[0_10px_22px_rgba(0,0,0,0.35)]" />
      <span className={`j-washi absolute -top-2 -rotate-6 rounded-[2px] ${lg ? "-left-2 h-7 w-24" : "-left-1 h-4 w-12"}`} />
      <span
        className={`absolute rounded-[6px] bg-j-photocopy text-center text-j-ink ${
          lg ? "inset-x-8 top-[104px] px-2 py-4" : "inset-x-3.5 top-[48px] px-1 py-1.5"
        }`}
      >
        <span className={`block font-extrabold uppercase tracking-[0.12em] text-j-ink-muted ${lg ? "text-[12px]" : "text-[7px]"}`}>
          Diario di
        </span>
        <span className={`block truncate font-extrabold leading-tight ${lg ? "text-[26px]" : "text-[12px]"}`}>{firstName}</span>
      </span>
      <span className={`j-sticker absolute -rotate-6 ${lg ? "left-8 top-8 text-[40px]" : "left-4 top-3 text-[20px]"}`}>
        {DIARY_STICKERS[0]}
      </span>
      <span className={`j-sticker absolute rotate-6 ${lg ? "bottom-8 left-8 text-[36px]" : "bottom-2.5 left-4 text-[18px]"}`}>
        {DIARY_STICKERS[1]}
      </span>
      <span className={`j-sticker absolute -rotate-3 ${lg ? "bottom-7 right-6 text-[36px]" : "bottom-2 right-2 text-[18px]"}`}>
        {DIARY_STICKERS[2]}
      </span>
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

/** Uno dei due oggetti che escono dallo zaino: è un bottone */
function BackpackItem({
  emoji,
  name,
  hint,
  tilt,
  delay,
  onClick,
  children,
}: {
  emoji: string;
  name: string;
  hint: string;
  tilt: number;
  delay: number;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className="j-rise pointer-events-auto flex w-[148px] flex-col items-center gap-2 rounded-j-note px-2 pb-1 pt-2 hover:bg-white/5 sm:w-[170px]"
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
    </button>
  );
}

/* ---------- Pannelli dal basso ---------- */

function BottomSheet({
  open,
  onClose,
  titleId,
  title,
  closeLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  title: ReactNode;
  closeLabel: string;
  children: ReactNode;
}) {
  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId}>
      <div className="pointer-events-none flex min-h-full items-end justify-center pt-12">
        <div className="j-sheet j-on-paper j-lines pointer-events-auto relative max-h-[88dvh] w-full max-w-[760px] overflow-y-auto rounded-t-j-sheet bg-j-paper pb-10 pl-12 pr-4 pt-5 text-j-ink shadow-[0_-12px_40px_rgba(0,0,0,0.4)] sm:pl-16 sm:pr-8">
          {/* anelli a sinistra */}
          <span aria-hidden="true" className="j-rings absolute bottom-0 left-3 top-0 w-[18px] sm:left-5" />
          <div className="flex items-center justify-between gap-4">
            <h2 id={titleId} className="text-[24px] font-extrabold leading-tight">
              {title}
            </h2>
            <CloseButton label={closeLabel} onClick={onClose} onPaper />
          </div>
          {children}
        </div>
      </div>
    </Modal>
  );
}

function LessonEntry({ lesson, subject }: { lesson: BackpackLesson; subject: string }) {
  return (
    <li className="flex flex-col gap-1 border-t border-j-ink/15 pt-4 first:border-t-0 first:pt-0">
      <div className="flex items-center gap-3">
        <span className="relative block aspect-video w-24 shrink-0 overflow-hidden rounded-[10px] bg-j-paper-sunk sm:w-28">
          {lesson.thumbnailUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- fotogrammi di riferimento, poi dal catalogo
            <img src={lesson.thumbnailUrl} alt="" className="absolute inset-0 size-full object-cover" />
          ) : (
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-[22px]">
              🎬
            </span>
          )}
        </span>
        <span className="flex min-w-0 flex-col">
          <h3 className="text-[17px] font-extrabold leading-snug">{lesson.title}</h3>
          <span className="text-[14px] text-j-ink-muted">Vista il {lesson.date}</span>
        </span>
      </div>
      {lesson.notes.length > 0 && (
        <ul aria-label={`Appunti su ${lesson.title}`} className="flex flex-col">
          {lesson.notes.map((note) => (
            <li key={note.text} className="text-[16px] leading-9">
              {note.ask ? (
                <Highlight yellow>
                  <span aria-hidden="true">❓ </span>
                  <strong>Da chiedere:</strong> {note.text}
                </Highlight>
              ) : (
                <Highlight subject={subject}>{note.text}</Highlight>
              )}
            </li>
          ))}
        </ul>
      )}
      <Button href={lesson.href} surface="paper" variant="tertiary" className="self-start">
        <span aria-hidden="true">＋ </span>Aggiungi un appunto
        <span className="sr-only"> su {lesson.title}</span>
      </Button>
    </li>
  );
}

function NotebookPanel({ subjects, baseId }: { subjects: BackpackSubject[]; baseId: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = subjects[active];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const to = e.key === "Home" ? 0 : e.key === "End" ? subjects.length - 1 : (active + delta + subjects.length) % subjects.length;
    if (!delta && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="mt-4 flex flex-col gap-5">
      <div role="tablist" aria-label="Materie" className="flex flex-wrap gap-2">
        {subjects.map((s, i) => {
          const selected = i === active;
          return (
            <button
              key={s.subject}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`min-h-11 rounded-t-j-tag px-4 text-[15px] text-j-ink ${
                selected ? "font-extrabold shadow-[inset_0_-3px_0_var(--j-ink)]" : "font-semibold hover:shadow-[inset_0_-2px_0_var(--j-ink-muted)]"
              }`}
              style={{ background: subjectColor(s.subject) }}
            >
              {s.subject}
            </button>
          );
        })}
      </div>
      {current && (
        <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${active}`} tabIndex={0}>
          {current.lessons.length === 0 ? (
            <p className="text-[16px] leading-9 text-j-ink-muted">Ancora nessuna lezione vista in {current.subject}.</p>
          ) : (
            <ul className="flex flex-col gap-5">
              {current.lessons.map((lesson) => (
                <LessonEntry key={lesson.id} lesson={lesson} subject={current.subject} />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- Lo zaino ---------- */

export function JBackpack({ firstName, notebook }: { firstName: string; notebook: BackpackSubject[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [sheet, setSheet] = useState<"notebook" | "diary" | null>(null);
  const closeAll = () => {
    setSheet(null);
    setOpen(false);
  };

  return (
    <>
      <Note labelId={`${id}-titolo`} className="flex items-center gap-4 md:gap-6">
        <Backpack className="w-24 shrink-0 sm:w-28" />
        <div className="flex min-w-0 flex-col items-start gap-2">
          <h2 id={`${id}-titolo`} className="text-[20px] font-extrabold leading-tight">
            <span aria-hidden="true">🎒&nbsp;</span>Il tuo zaino
          </h2>
          <p className="text-[15px] leading-snug text-j-on-night-muted">Dentro ci sono il diario e il quaderno degli appunti.</p>
          <Button aria-haspopup="dialog" onClick={() => setOpen(true)} className="mt-1">
            Apri lo zaino <span aria-hidden="true">↗</span>
          </Button>
        </div>
      </Note>

      <Modal open={open} onClose={closeAll} labelledBy={`${id}-cosa`}>
        <div className="pointer-events-none mx-auto flex min-h-full w-full max-w-[560px] flex-col px-4 pb-8 pt-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id={`${id}-cosa`} className="pointer-events-auto text-[28px] font-extrabold leading-tight">
              Cosa prendi?
            </h2>
            <CloseButton label="Chiudi lo zaino" onClick={closeAll} />
          </div>
          <div className="flex flex-1 flex-col items-center justify-end pt-8">
            <div className="relative z-10 -mb-14 flex items-end justify-center gap-3 sm:gap-8">
              <BackpackItem emoji="📔" name="Diario" hint="Decoralo come vuoi" tilt={-5} delay={60} onClick={() => setSheet("diary")}>
                <DiaryArt firstName={firstName} />
              </BackpackItem>
              <BackpackItem emoji="📓" name="Quaderno" hint="Lezioni viste e appunti" tilt={4} delay={120} onClick={() => setSheet("notebook")}>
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

      <BottomSheet
        open={sheet === "notebook"}
        onClose={() => setSheet(null)}
        titleId={`${id}-quaderno`}
        title={
          <>
            <span aria-hidden="true">📓&nbsp;</span>Quaderno degli appunti
          </>
        }
        closeLabel="Chiudi il quaderno"
      >
        <NotebookPanel subjects={notebook} baseId={`${id}-q`} />
      </BottomSheet>

      <BottomSheet
        open={sheet === "diary"}
        onClose={() => setSheet(null)}
        titleId={`${id}-diario`}
        title={
          <>
            <span aria-hidden="true">📔&nbsp;</span>Il tuo diario
          </>
        }
        closeLabel="Chiudi il diario"
      >
        {/* TODO (Giulia): il contenuto del diario non è ancora deciso: per ora copertina e progressi */}
        <div className="mt-6 flex flex-col items-center gap-6">
          <DiaryArt firstName={firstName} size="lg" />
          <Button href="/my/progress" surface="paper">
            I tuoi progressi <span aria-hidden="true">→</span>
          </Button>
        </div>
      </BottomSheet>
    </>
  );
}
