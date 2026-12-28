"use client";

import { Check, Pencil, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { MONTH_SHORT, dayOfMonth, isoDate, longDayLabel, monthIndex } from "@/lib/dates";
import { EXAM_NOTE_MAX, loadExamNote, newId, saveExamNote, useExamNote } from "@/lib/examNotes";
import type { ExamNoteContent, ExamNoteTag } from "@/types/examNote";

/* =====================================================================
   La nota della verifica: foglietto bianco con l'angolo piegato, si scrive direttamente qui sopra.
   Vuota è già un campo: si tocca e si scrive (tag e bottone con la spunta compaiono allora). Scritta, si riapre con la matita.
   Ogni riga ha il suo cerchietto, come le liste di Note su iPhone: toccato, la riga si barra e dopo poco sparisce.
   Il cerchietto c'è già mentre si scrive e ne compare uno a ogni a capo. Sparita l'ultima, spariscono anche i tag e il foglietto torna vuoto.
   Dati e salvataggio stanno in lib/examNotes. La posizione la dà chi lo usa con className;
   le misure cambiano con la larghezza del contenitore (@container), da 620px come nel post-it della Home.
   ===================================================================== */

const TAGS: { id: ExamNoteTag; label: string }[] = [
  { id: "ask_teacher", label: "chiedi alla prof" },
  { id: "review", label: "da ripassare" },
  { id: "bring", label: "da portare" },
];

const HINT = "Che argomenti ci sono? Cosa ha detto la prof?";
const EMPTY: ExamNoteContent = { text: "", tags: [] };

/** Pausa dopo l'ultima lettera prima di salvare */
const SAVE_AFTER = 800;
/** Tempo per ripensarci prima che le righe fatte spariscano */
const CLEAR_AFTER = 4000;
/** I caratteri rimasti si vedono solo sotto questo numero */
const SHOW_LEFT_UNDER = 30;

/** Il cerchietto è piccolo, l'area da toccare è 44px */
const CIRCLE =
  "flex size-[22px] shrink-0 cursor-pointer items-center justify-center rounded-full border-2 after:absolute after:-inset-x-3 after:-inset-y-1 after:content-['']";

type SaveStatus = "saved" | "failed" | null;

/* ---------- La scrittura ---------- */

function NoteEditor({
  examId,
  initial,
  open,
  labelledBy,
  status,
  onStatus,
  onOpen,
  onClose,
}: {
  examId: string;
  /** La nota salvata quando si apre la scrittura */
  initial: ExamNoteContent;
  /** false: nota vuota che aspetta, si vede solo il campo */
  open: boolean;
  labelledBy: string;
  status: SaveStatus;
  onStatus: (status: SaveStatus) => void;
  onOpen: () => void;
  /** keepFocus: il focus resta nella nota; false se lo studente è già andato altrove */
  onClose: (keepFocus: boolean, completeLine?: number) => void;
}) {
  const [draft, setDraft] = useState(initial);
  // Quello che manca da salvare: fuori dallo stato, perché serve anche mentre la pagina si chiude
  const pending = useRef<{ content: ExamNoteContent | null; changeId: string | null; timer: number }>({
    content: null,
    changeId: null,
    timer: 0,
  });
  const field = useRef<HTMLTextAreaElement>(null);
  const leftId = useId();
  const left = EXAM_NOTE_MAX - draft.text.length;

  /** Salva ciò che manca; false se non è riuscito */
  const save = useCallback(async () => {
    const p = pending.current;
    window.clearTimeout(p.timer);
    const content = p.content;
    if (!content) return true;
    p.content = null;
    p.changeId ??= newId();
    try {
      await saveExamNote(examId, content, p.changeId);
      // Se intanto ha scritto altro, «Salvata» arriva con il prossimo salvataggio
      if (!p.content) onStatus("saved");
      return true;
    } catch {
      p.content ??= content;
      onStatus("failed");
      return false;
    }
  }, [examId, onStatus]);

  const change = (next: ExamNoteContent) => {
    const p = pending.current;
    setDraft(next);
    onStatus(null);
    p.content = next;
    window.clearTimeout(p.timer);
    p.timer = window.setTimeout(save, SAVE_AFTER);
  };

  const done = async () => {
    if (await save()) onClose(true);
  };

  /** Cerchietto toccato mentre scrive: salva, chiude e segna quella riga come fatta */
  const complete = async (index: number) => {
    const lines = draft.text.split("\n");
    if (!lines[index]?.trim()) return field.current?.focus();
    const line = lines.slice(0, index).filter((l) => l.trim()).length;
    if (await save()) onClose(true, line);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || e.nativeEvent.isComposing) return;
    window.clearTimeout(pending.current.timer);
    pending.current.content = null;
    if (status === "failed") onStatus(null);
    onClose(true);
  };

  // Aperta con la matita: si scrive in fondo al testo. Vuota non prende il focus da sola (sul telefono aprirebbe la tastiera)
  const openAtStart = useRef(open);
  useEffect(() => {
    const el = field.current;
    if (!el || !openAtStart.current) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, []);

  // Se cambia pagina, chiude la scheda o passa a un'altra app prima della pausa
  useEffect(() => {
    const flush = () => void save();
    const onHide = () => document.visibilityState === "hidden" && flush();
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onHide);
      flush();
    };
  }, [save]);

  return (
    <div
      onKeyDown={open ? onKeyDown : undefined}
      onFocus={onOpen}
      onBlur={async (e) => {
        const editor = e.currentTarget;
        if (editor.contains(e.relatedTarget)) return;
        // È uscito dalla nota: se poi riprende a scrivere è un'altra modifica
        const p = pending.current;
        if (!(await save())) return;
        p.changeId = null;
        // Uscito senza scrivere niente: torna vuota. Dopo un attimo, così il clic che l'ha fatto uscire non manca il bersaglio
        if (draft.text.trim() || draft.tags.length > 0) return;
        window.setTimeout(() => {
          if (editor.isConnected && !p.content && !editor.contains(document.activeElement)) onClose(false);
        }, 250);
      }}
      className="mt-2 flex flex-1 flex-col gap-3"
    >
      {/* Una copia invisibile del testo sta sotto il campo, riga per riga: gli dà l'altezza e tiene i cerchietti
          accanto a ogni riga, anche quella appena aperta andando a capo. Stesso carattere e stessi margini del campo */}
      <div className={`grid text-[17px] font-bold leading-[26px] ${open ? "min-h-[104px]" : ""}`}>
        <div aria-hidden="true" className="pointer-events-none z-10 [grid-area:1/1]">
          {(draft.text || HINT).split("\n").map((line, i) => (
            <div key={i} className={`relative min-h-[26px] whitespace-pre-wrap break-words pl-8 ${draft.text ? "" : "font-medium"}`}>
              <button
                type="button"
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => complete(i)}
                className={`${CIRCLE} pointer-events-auto absolute left-0 top-0.5 border-j-ink-muted hover:border-j-ink`}
              />
              <span className="invisible">{line || "\u200b"}</span>
            </div>
          ))}
        </div>
        <textarea
          ref={field}
          aria-labelledby={labelledBy}
          aria-describedby={left < SHOW_LEFT_UNDER ? leftId : undefined}
          rows={1}
          maxLength={EXAM_NOTE_MAX}
          value={draft.text}
          placeholder={HINT}
          onChange={(e) => change({ ...draft, text: e.target.value })}
          className="block size-full resize-none overflow-hidden break-words bg-transparent pl-8 text-j-ink !outline-none [grid-area:1/1] placeholder:font-medium placeholder:text-j-ink-muted"
        />
      </div>
      {left < SHOW_LEFT_UNDER && (
        <p id={leftId} className="-mt-2 text-[13px] font-semibold text-j-ink-muted">
          {left === 1 ? "1 carattere rimasto" : `${left} caratteri rimasti`}
        </p>
      )}
      {open && (
      <div role="group" aria-label="Tag, facoltativi" className="-ml-1.5 flex flex-wrap gap-x-1">
        {TAGS.map((tag) => {
          const on = draft.tags.includes(tag.id);
          return (
            <button
              key={tag.id}
              type="button"
              aria-pressed={on}
              // Il campo tiene il focus: sul telefono la tastiera resta aperta
              onPointerDown={(e) => e.preventDefault()}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() =>
                change({ ...draft, tags: on ? draft.tags.filter((t) => t !== tag.id) : [...draft.tags, tag.id] })
              }
              className={`inline-flex min-h-10 cursor-pointer items-center px-1.5 text-[14px] font-bold ${
                on ? "text-j-ink" : "text-j-ink-muted hover:text-j-ink"
              }`}
            >
              {/* Scelto: passato con l'evidenziatore */}
              <span className={`rounded-[5px] px-1 py-0.5 ${on ? "bg-j-highlight" : ""}`}>
                <span aria-hidden="true">#</span>
                {tag.label}
              </span>
            </button>
          );
        })}
      </div>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pr-8">
        {open && (
        <button
          type="button"
          aria-label="Salva e chiudi la nota"
          onMouseDown={(e) => e.preventDefault()}
          onClick={done}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-j-night text-white hover:bg-j-night-hover"
        >
          <Check aria-hidden="true" size={22} strokeWidth={2.75} />
        </button>
        )}
        <Status status={status} onRetry={save} />
      </div>
    </div>
  );
}

function Status({ status, onRetry }: { status: SaveStatus; onRetry?: () => void }) {
  return (
    <span role="status" className="text-[13px] font-semibold text-j-ink-muted">
      {status === "saved" && "Salvata"}
      {status === "failed" && (
        <span className="text-j-correction">
          Non salvata.{" "}
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={onRetry}
            className="min-h-11 font-bold underline underline-offset-4"
          >
            Riprova
          </button>
        </span>
      )}
    </span>
  );
}

/* ---------- La lettura: le righe con il cerchietto ---------- */

function NoteItems({
  examId,
  version,
  content,
  onStatus,
  status,
  onEdit,
  onCleared,
  besideClose,
}: {
  examId: string;
  version: number;
  content: ExamNoteContent;
  status: SaveStatus;
  onStatus: (status: SaveStatus) => void;
  onEdit: () => void;
  /** Le righe fatte sono sparite; hadFocus: il focus era sul cerchietto o su «Annulla» */
  onCleared: (hadFocus: boolean) => void;
  /** Nell'angolo c'è la X: matita e «Annulla» si spostano a sinistra */
  besideClose: boolean;
}) {
  const id = useId();
  const [done, setDone] = useState<number[]>([]);
  // Fuori dallo stato: serve anche mentre la pagina si chiude
  const pending = useRef<{ next: ExamNoteContent | null; completed: string[]; timer: number }>({
    next: null,
    completed: [],
    timer: 0,
  });
  const root = useRef<HTMLDivElement>(null);
  const lines = content.text.split("\n").filter((l) => l.trim());
  const tags = TAGS.filter((t) => content.tags.includes(t.id));
  const tagList = tags.length > 0 && (
    <ul aria-label="Tag" className="flex flex-wrap gap-x-2.5">
      {tags.map((t) => (
        <li key={t.id} className="text-[13px] font-semibold leading-5 text-j-ink-muted">
          <span aria-hidden="true">#</span>
          {t.label}
        </li>
      ))}
    </ul>
  );

  const clear = useCallback(async () => {
    const p = pending.current;
    window.clearTimeout(p.timer);
    const next = p.next;
    if (!next) return;
    p.next = null;
    // Prima di salvare: dopo, queste righe non ci sono più
    const hadFocus = !!root.current?.contains(document.activeElement);
    try {
      await saveExamNote(examId, next, newId(), { lines: p.completed, version });
      onStatus(null);
      onCleared(hadFocus);
    } catch {
      p.next = next;
      onStatus("failed");
    }
  }, [examId, version, onStatus, onCleared]);

  const mark = (next: number[]) => {
    const p = pending.current;
    window.clearTimeout(p.timer);
    setDone(next);
    onStatus(null);
    const left = lines.filter((_, i) => !next.includes(i));
    p.next = next.length === 0 ? null : { text: left.join("\n"), tags: left.length > 0 ? content.tags : [] };
    p.completed = lines.filter((_, i) => next.includes(i));
    if (p.next) p.timer = window.setTimeout(clear, CLEAR_AFTER);
  };

  // Se cambia pagina o chiude la scheda prima che spariscano
  useEffect(() => {
    const flush = () => void clear();
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [clear]);

  const size =
    content.text.length > 90 ? "text-[16px] leading-[22px]" : content.text.length > 60 ? "text-[18px] leading-6" : "text-[20px] leading-[26px]";

  return (
    <div ref={root}>
      {done.length > 0 ? (
        <button
          type="button"
          onClick={() => mark([])}
          className={`absolute top-3 inline-flex min-h-11 cursor-pointer items-center text-[14px] font-bold underline underline-offset-4 @min-[620px]:top-5 ${besideClose ? "right-13" : "right-5"}`}
        >
          Annulla
        </button>
      ) : (
        <button
          type="button"
          aria-label="Modifica la nota"
          onClick={onEdit}
          className={`absolute top-3 flex size-11 cursor-pointer items-center justify-center rounded-full text-j-ink-muted hover:bg-j-paper-sunk hover:text-j-ink @min-[620px]:top-5 ${besideClose ? "right-12.5" : "right-2.5"}`}
        >
          <Pencil aria-hidden="true" size={17} strokeWidth={2.25} />
        </button>
      )}
      {/* Solo tag, senza testo: la riga sono i tag */}
      <ul aria-label="Cose da fare" className="mt-2.5 flex flex-col gap-2">
        {(lines.length > 0 ? lines : [null]).map((line, i) => {
          const on = done.includes(i);
          return (
            <li key={i} className={`flex items-start gap-2.5 transition-opacity motion-reduce:transition-none ${on ? "opacity-60" : ""}`}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                aria-label="Fatto"
                aria-describedby={`${id}-${i}`}
                onClick={() => mark(on ? done.filter((d) => d !== i) : [...done, i])}
                className={`${CIRCLE} relative mt-0.5 ${
                  on ? "border-j-ink bg-j-ink text-white" : "border-j-ink-muted hover:border-j-ink"
                }`}
              >
                {on && <Check aria-hidden="true" size={13} strokeWidth={4} />}
              </button>
              <div id={`${id}-${i}`} className={`min-w-0 break-words font-extrabold ${size} ${on ? "line-through decoration-2" : ""}`}>
                {line ?? tagList}
              </div>
            </li>
          );
        })}
      </ul>
      {lines.length > 0 && tagList && <div className="mt-2 pl-8 pr-4">{tagList}</div>}
      {status === "failed" && <Status status={status} onRetry={clear} />}
    </div>
  );
}

/* ---------- Il foglietto ---------- */

/** «24 dic» */
const shortDay = (iso: string) => `${dayOfMonth(iso)} ${MONTH_SHORT[monthIndex(iso)].toLowerCase()}`;

export function JExamNote({
  examId,
  title,
  onHide,
  className = "",
}: {
  examId: string;
  title: string;
  /** Se c'è, una X nell'angolo chiude il foglietto; quello che ha scritto si salva */
  onHide?: () => void;
  className?: string;
}) {
  const id = useId();
  const { status: loaded, note } = useExamNote(examId);
  const [writing, setWriting] = useState(false);
  const [status, setStatus] = useState<SaveStatus>(null);
  const sheet = useRef<HTMLElement>(null);
  const takeFocus = useRef(false);
  const lineToComplete = useRef<number | undefined>(undefined);
  /** Cambia a ogni chiusura: il campo vuoto riparte pulito */
  const [round, setRound] = useState(0);

  const content = note ?? EMPTY;
  const empty = !content.text && content.tags.length === 0;
  const day = note && isoDate(new Date(note.updatedAt));

  const open = useCallback(() => setWriting(true), []);
  const close = useCallback((keepFocus: boolean, completeLine?: number) => {
    lineToComplete.current = completeLine;
    takeFocus.current = keepFocus;
    setWriting(false);
    setRound((n) => n + 1);
  }, []);

  useEffect(() => {
    if (writing || !takeFocus.current) return;
    takeFocus.current = false;
    // Il focus va sul foglietto, senza contorno: con Tab si arriva subito alla matita e ai cerchietti
    sheet.current?.focus();
    const line = lineToComplete.current;
    if (line === undefined) return;
    // Al fotogramma dopo, quando le righe sono pronte
    requestAnimationFrame(() => sheet.current?.querySelectorAll<HTMLElement>("[role=checkbox]")[line]?.click());
  }, [writing, round]);

  // A scrittura chiusa «Salvata» resta qualche secondo
  useEffect(() => {
    if (writing || status !== "saved") return;
    const timer = window.setTimeout(() => setStatus(null), 4000);
    return () => window.clearTimeout(timer);
  }, [writing, status]);

  return (
    <section
      ref={sheet}
      data-exam-note
      tabIndex={-1}
      aria-labelledby={id}
      // Vuota: si può toccare in qualsiasi punto del foglietto
      onClick={() => {
        if (empty && !writing) sheet.current?.querySelector("textarea")?.focus();
      }}
      className={`j-on-paper relative z-10 text-j-ink !outline-none transition-transform duration-200 [filter:drop-shadow(0_10px_16px_rgba(42,33,64,0.3))] motion-reduce:transition-none ${
        writing ? "" : `${empty ? "cursor-text" : ""} rotate-2 @min-[620px]:rotate-[3.2deg]`
      } ${className}`}
    >
      <div className="flex flex-col bg-[#fffdf6] bg-[linear-gradient(#ece5d6_18px,transparent_44px)] px-5 pb-4 pt-6 [clip-path:polygon(0_0,100%_0,100%_calc(100%_-_26px),calc(100%_-_26px)_100%,0_100%)] @min-[620px]:min-h-[236px] @min-[620px]:pt-8">
        <h3 id={id} className={`text-[13px] font-semibold leading-5 text-j-ink-muted ${onHide ? "pr-22" : "pr-14"}`}>
          {title}
        </h3>
        {onHide && (
          <button
            type="button"
            aria-label="Chiudi la nota"
            onClick={(e) => {
              e.stopPropagation();
              onHide();
            }}
            className="absolute right-1.5 top-3 flex size-11 cursor-pointer items-center justify-center rounded-full text-j-ink-muted hover:bg-j-paper-sunk hover:text-j-ink @min-[620px]:top-5"
          >
            <X aria-hidden="true" size={20} strokeWidth={2.5} />
          </button>
        )}

        {writing || (loaded === "ready" && empty) ? (
          <NoteEditor
            key={round}
            examId={examId}
            initial={{ text: content.text, tags: content.tags }}
            open={writing}
            labelledBy={id}
            status={status}
            onStatus={setStatus}
            onOpen={open}
            onClose={close}
          />
        ) : note ? (
          <>
            {/* Cambiata da un'altra parte: le righe segnate qui non valgono più */}
            <NoteItems
              key={note.version}
              examId={examId}
              version={note.version}
              content={content}
              status={status}
              onStatus={setStatus}
              onEdit={() => {
                setStatus(null);
                setWriting(true);
              }}
              onCleared={close}
              besideClose={!!onHide}
            />
            {/* Quando è stata scritta: in piccolo, in fondo, accanto all'angolo piegato */}
            <div className="mt-auto flex items-center justify-between gap-2 pr-8 pt-3 text-[12px] leading-4 text-j-ink-muted">
              <span role="status">{status === "saved" && "Salvata"}</span>
              {day && (
                <time dateTime={day}>
                  <span aria-hidden="true">{shortDay(day)}</span>
                  <span className="sr-only">Scritta {longDayLabel(day)}</span>
                </time>
              )}
            </div>
          </>
        ) : loaded === "error" ? (
          <p role="alert" className="mt-2 text-[15px] font-medium leading-snug">
            Non riesco ad aprire la nota.{" "}
            <button
              type="button"
              onClick={() => void loadExamNote(examId)}
              className="min-h-11 font-bold underline underline-offset-4"
            >
              Riprova
            </button>
          </p>
        ) : (
          // Stessa altezza della nota vuota, così la pagina non salta
          <p aria-hidden="true" className="invisible mt-2 pl-8 text-[17px] font-medium leading-[26px]">
            {HINT}
          </p>
        )}
      </div>
      {/* L'angolo piegato */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[42px] w-[46px] bg-[#d9d0bd] [clip-path:polygon(0_100%,100%_0,100%_calc(100%_-_26px),calc(100%_-_26px)_100%)]"
      />
    </section>
  );
}
