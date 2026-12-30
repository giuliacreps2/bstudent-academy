import type { KeyboardEvent } from "react";

/* =====================================================================
   Testo con i segni dello studente: evidenziatore, sottolineatura a matita e nota sopra la parola.
   I segni stanno sulle parole, non sullo schermo: restano al loro posto anche se con «Aa» il testo si sposta.
   Le parole sono <span> in linea, non bottoni: così vanno a capo esattamente come nel campo di testo che sta sopra.
   ===================================================================== */

export const HIGHLIGHTS = {
  yellow: { label: "Giallo", color: "#FFE45C" },
  pink: { label: "Rosa", color: "#FFB3D4" },
  green: { label: "Verde", color: "#A6EBC4" },
} as const;
export type Highlight = keyof typeof HIGHLIGHTS;

export type WordMark = { color?: Highlight; pencil?: boolean; note?: string };
/** Per numero di parola */
export type Marks = Record<number, WordMark>;

export const wordsOf = (text: string) => text.split(/\s+/).filter(Boolean);
/** Senza punteggiatura */
export const bare = (word: string) => word.replace(/[^\p{L}]/gu, "");

/** Se il testo cambia, i segni seguono le loro parole */
export function moveMarks(marks: Marks, before: string, after: string): Marks {
  const a = wordsOf(before);
  const b = wordsOf(after);
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let end = 0;
  while (end < a.length - start && end < b.length - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end++;
  const shift = b.length - a.length;
  const moved: Marks = {};
  for (const [key, mark] of Object.entries(marks)) {
    const i = Number(key);
    if (i < start || (shift === 0 && i < b.length)) moved[i] = mark;
    else if (i >= a.length - end) moved[i + shift] = mark;
  }
  return moved;
}

export function MarkedText({
  text,
  marks,
  selected,
  canTap,
  isLit,
  isHelped,
  onTap,
  onDrag,
}: {
  text: string;
  marks: Marks;
  /** La parola su cui sta scrivendo la nota */
  selected?: number;
  /** Con uno strumento in mano: le parole che si toccano */
  canTap?: (word: string) => boolean;
  /** Le parole accese dalla lampadina */
  isLit?: (word: string) => boolean;
  /** Le parole con un aiuto già aperto: hanno la lampadina e si ritoccano per rileggerlo */
  isHelped?: (word: string) => boolean;
  onTap?: (index: number, word: string) => void;
  /** Col mouse si può trascinare su più parole */
  onDrag?: (index: number) => void;
}) {
  const parts = text.split(/(\s+)/).filter(Boolean);
  let count = -1;
  const items = parts.map((part) => (/^\s/.test(part) ? { part, i: -1 } : { part, i: ++count }));
  return (
    <>
      {items.map(({ part, i }, k) => {
        if (i < 0) {
          // Lo spazio fra due parole dello stesso colore si colora: il tratto è continuo
          const color = marks[items[k - 1]?.i]?.color;
          const same = color && color === marks[items[k + 1]?.i]?.color;
          return (
            <span key={k} style={same ? { background: HIGHLIGHTS[color].color } : undefined}>
              {part}
            </span>
          );
        }
        const mark = marks[i];
        const tap = canTap?.(part) ?? false;
        const help = isHelped?.(part) ?? false;
        return (
          <span
            key={k}
            style={mark?.color ? { background: HIGHLIGHTS[mark.color].color } : undefined}
            className={`relative rounded-[3px] ${mark?.pencil ? "underline decoration-j-ink decoration-2 underline-offset-4" : ""} ${
              tap ? "cursor-pointer hover:bg-j-latin/70" : ""
            } ${isLit?.(part) ? "bg-j-latin outline-2 outline-j-latin-ink" : ""} ${selected === i ? "outline-2 outline-j-ink" : ""} ${help && !mark?.pencil ? "underline decoration-j-ink-muted decoration-dotted decoration-2 underline-offset-4" : ""}`}
            {...(tap && {
              role: "button",
              tabIndex: 0,
              "aria-label": `${part}${mark?.color ? `, evidenziata in ${HIGHLIGHTS[mark.color].label.toLowerCase()}` : ""}${mark?.pencil ? ", sottolineata" : ""}${mark?.note ? `, nota: ${mark.note}` : ""}${help ? ", aiuto già aperto" : ""}`,
              onClick: () => onTap?.(i, part),
              onKeyDown: (e: KeyboardEvent) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                onTap?.(i, part);
              },
              onPointerEnter: (e: React.PointerEvent) => {
                if (e.pointerType === "mouse" && e.buttons === 1) onDrag?.(i);
              },
              onPointerLeave: (e: React.PointerEvent) => {
                if (e.pointerType === "mouse" && e.buttons === 1) onDrag?.(i);
              },
            })}
          >
            {part}
            {help && (
              <span aria-hidden="true" className="pointer-events-none absolute -right-[9px] -top-[9px] text-[13px] leading-none!">
                💡
              </span>
            )}
            {mark?.note && (
              <span className="pointer-events-none absolute -top-[15px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] font-bold leading-[14px]! tracking-normal! text-j-ink-muted">
                {mark.note}
              </span>
            )}
          </span>
        );
      })}
    </>
  );
}
