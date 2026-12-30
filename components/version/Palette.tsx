"use client";

import { Eraser, Highlighter, Keyboard, Lightbulb, Pencil, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { HIGHLIGHTS, type Highlight } from "@/components/version/MarkedText";
import { CloseButton } from "@/components/journal/Modal";
import { TRANSLATE as T, type Hint } from "@/lib/mvp/versionFlow";

/* Gli strumenti di «Traduce»: uno alla volta, poi si toccano le parole.
   Toolbar sono i tasti (in riga sul telefono, in colonna da computer); ToolOptions è la riga che cambia con lo strumento. */

export type Tool = "write" | "pencil" | "marker" | "help" | "eraser";

const TOOLS: { id: Tool; label: string; icon: LucideIcon }[] = [
  { id: "write", label: "Scrivi", icon: Keyboard },
  { id: "pencil", label: "Matita", icon: Pencil },
  { id: "marker", label: "Evidenzia", icon: Highlighter },
  { id: "help", label: "Aiuti", icon: Lightbulb },
  { id: "eraser", label: "Gomma", icon: Eraser },
];

const BOX = "rounded-j-note border border-white/20 bg-j-note-solid shadow-j-paper";

export function ToolOptions({
  tool,
  color,
  onColor,
  helpsLeft,
  note,
  hint,
  onCloseHint,
  className = "",
}: {
  tool: Tool;
  color: Highlight;
  onColor: (color: Highlight) => void;
  helpsLeft: number;
  /** La parola scelta con la matita e la sua nota */
  note: { word: string; text: string; onChange: (text: string) => void } | null;
  /** L'aiuto aperto: prende il posto delle opzioni finché non si chiude */
  hint: Hint | null;
  onCloseHint: () => void;
  className?: string;
}) {
  if (hint)
    return (
      <div
        className={`j-on-paper flex items-start gap-3 rounded-[4px_4px_14px_4px] bg-j-postit py-2 pl-4 pr-2 text-[15px] leading-snug text-j-ink shadow-j-paper ${className}`}
      >
        <div role="status" className="min-w-0 flex-1 self-center">
          <p>
            <span aria-hidden="true">💡 </span>
            <b>{hint.word}</b>
            {hint.lemma ? (
              <>
                : sul vocabolario cerca <b>{hint.lemma}</b>.
              </>
            ) : (
              // TODO (Giulia): indizio da scrivere
              ": indizio da scrivere."
            )}
          </p>
          {hint.remember && <p>Da ricordare: {hint.remember}</p>}
        </div>
        <CloseButton label="Chiudi l’aiuto" onClick={onCloseHint} />
      </div>
    );

  let extra: ReactNode = null;
  if (tool === "pencil")
    extra = note ? (
      <div className="flex flex-wrap items-center gap-2">
        {T.notes.map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={note.text === n}
            onClick={() => note.onChange(note.text === n ? "" : n)}
            className={`min-h-11 cursor-pointer rounded-full px-3.5 text-[15px] font-bold ${note.text === n ? "bg-j-latin text-j-ink" : "bg-j-control hover:bg-j-control-hover"}`}
          >
            {n}
          </button>
        ))}
        <input
          aria-label={`Nota sopra ${note.word}`}
          placeholder="Altra nota"
          maxLength={12}
          value={note.text}
          onChange={(e) => note.onChange(e.target.value)}
          className="h-11 min-w-0 flex-[1_1_96px] rounded-full border border-white/40 bg-transparent px-4 text-[16px] placeholder:text-j-on-night-muted"
        />
      </div>
    ) : (
      T.pencilTip
    );
  if (tool === "marker")
    extra = (
      <div className="flex items-center justify-between gap-3">
        <p>{T.markerTip}</p>
        <div className="flex shrink-0">
          {(Object.keys(HIGHLIGHTS) as Highlight[]).map((c) => (
            <button
              key={c}
              type="button"
              aria-label={HIGHLIGHTS[c].label}
              aria-pressed={color === c}
              onClick={() => onColor(c)}
              className="flex size-11 cursor-pointer items-center justify-center"
            >
              <span
                className={`size-7 rounded-full ${color === c ? "outline-3 outline-offset-3 outline-white" : ""}`}
                style={{ background: HIGHLIGHTS[c].color }}
              />
            </button>
          ))}
        </div>
      </div>
    );
  if (tool === "help")
    extra =
      helpsLeft > 0 ? (
        <>
          <b>{T.helpTip.strong}</b>
          {T.helpTip.rest}
        </>
      ) : (
        T.helpsOver
      );
  if (tool === "eraser") extra = T.eraserTip;

  return extra && <div className={`${BOX} px-4 py-2.5 text-[15px] leading-snug ${className}`}>{extra}</div>;
}

export function Toolbar({ tool, onTool, helpsLeft, vertical = false }: { tool: Tool; onTool: (tool: Tool) => void; helpsLeft: number; vertical?: boolean }) {
  return (
    <div
      role="toolbar"
      aria-label="Strumenti"
      aria-orientation={vertical ? "vertical" : "horizontal"}
      className={`${BOX} flex gap-1 p-1.5 ${vertical ? "flex-col" : "@container/palette"}`}
    >
      {TOOLS.map(({ id, label, icon: Icon }) => {
        const on = tool === id;
        return (
          <button
            key={id}
            type="button"
            aria-pressed={on}
            aria-label={id === "help" ? `Aiuti: ne restano ${helpsLeft}` : label}
            // Toccando di nuovo lo strumento si torna a scrivere
            onClick={() => onTool(on ? "write" : id)}
            className={`relative flex min-h-13 min-w-0 ${vertical ? "" : "flex-1"} cursor-pointer flex-col items-center justify-center gap-0.5 rounded-j-control text-[12px] font-bold ${
              on ? "bg-j-latin text-j-ink" : "hover:bg-j-control-hover"
            }`}
          >
            <span className="relative">
              <Icon aria-hidden="true" size={22} strokeWidth={2.25} />
              {id === "help" && (
                <span
                  aria-hidden="true"
                  className="absolute -right-3.5 -top-1.5 flex size-4.5 items-center justify-center rounded-full bg-j-postit text-[12px] leading-none! tracking-normal! text-j-ink"
                >
                  {helpsLeft}
                </span>
              )}
            </span>
            <span className={`tracking-normal! ${vertical ? "" : "hidden @min-[310px]/palette:block"}`}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
