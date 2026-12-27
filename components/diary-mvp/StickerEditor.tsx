"use client";

import Link from "next/link";
import { useState } from "react";
import { DiaryCover } from "@/components/diary-mvp/DiaryCover";
import { COVER_COLORS, DIARY_ROUTES as R, EDIT, NAME, type PlacedSticker } from "@/lib/mvp/diario";

/* =====================================================================
   Diario 10 · Cambia gli sticker (mockup 08). Si tocca uno sticker sulla copertina per sceglierlo
   (bordo tratteggiato) e «Togli questo sticker»; dal vassoio si tocca per aggiungere (anche tutti lupi).
   «Colore» passa al colore dopo, «Nome» apre il campo del nome.
   Nel mockup gli sticker si spostano anche col dito: per ora no (DOMANDE.md). Niente è salvato.
   ===================================================================== */

const SPOTS = [
  [29, 18],
  [76, 18],
  [27, 80],
  [74, 80],
  [50, 88],
  [50, 12],
];

export function StickerEditor() {
  const [placed, setPlaced] = useState<PlacedSticker[]>(EDIT.placed);
  const [selected, setSelected] = useState<string | null>(EDIT.selected);
  const [color, setColor] = useState(0);
  const [name, setName] = useState(NAME);
  const [editName, setEditName] = useState(false);
  const [next, setNext] = useState(1);

  function add(emoji: string, label: string) {
    const free = SPOTS.find(([x, y]) => !placed.some((p) => Math.abs(p.x - x) < 10 && Math.abs(p.y - y) < 10)) ?? SPOTS[next % SPOTS.length];
    const id = `n${next}`;
    setNext((n) => n + 1);
    setPlaced((p) => [...p, { id, emoji, name: label, x: free[0], y: free[1], size: 29 }]);
    setSelected(id);
  }

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-[560px] flex-col gap-4">
      <header className="flex items-center justify-between gap-3">
        <Link href={R.home} className="inline-flex min-h-11 items-center px-2 text-[16px] font-bold text-j-tertiary underline underline-offset-4 hover:text-white">
          {EDIT.cancel}
        </Link>
        <h1 className="text-[20px] font-extrabold">{EDIT.title}</h1>
        {/* TODO (backend): salvare la copertina */}
        <Link href={R.home} className="inline-flex min-h-11 items-center rounded-full bg-[#fff] px-5 text-[16px] font-bold text-j-night no-underline">
          {EDIT.done}
        </Link>
      </header>
      <div className="flex justify-center">
        <DiaryCover color={COVER_COLORS[color]} name={name} width={272}>
          {placed.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Sticker: ${s.name}`}
              aria-pressed={selected === s.id}
              onClick={() => setSelected((x) => (x === s.id ? null : s.id))}
              className={`j-sticker absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[16px] p-1 leading-none ${
                selected === s.id ? "outline-dashed outline-[3px] outline-j-ink" : ""
              }`}
              style={{ left: `${s.x}%`, top: `${s.y}%`, fontSize: (272 * s.size) / 100 }}
            >
              {s.emoji}
            </button>
          ))}
        </DiaryCover>
      </div>
      <div className="flex h-11 items-center justify-center">
        {selected && (
          <button
            type="button"
            onClick={() => {
              setPlaced((p) => p.filter((s) => s.id !== selected));
              setSelected(null);
            }}
            className="min-h-11 px-2 text-[16px] font-bold text-j-tertiary underline underline-offset-4 hover:text-white"
          >
            {EDIT.remove}
          </button>
        )}
      </div>
      <section aria-labelledby="vassoio" className="flex flex-col gap-2.5 rounded-[22px] bg-j-note-solid px-3.5 pb-3.5 pt-4">
        <h2 id="vassoio" className="text-[16px] font-bold">
          {EDIT.add}
        </h2>
        <ul className="grid grid-cols-5 gap-1">
          {EDIT.tray.map((h) => (
            <li key={h.emoji}>
              <button
                type="button"
                aria-label={`Aggiungi ${h.name}`}
                onClick={() => add(h.emoji, h.name)}
                className="flex w-full flex-col items-center rounded-[14px] py-1 hover:bg-white/5"
              >
                <span aria-hidden="true" className="j-sticker text-[52px] leading-none">
                  {h.emoji}
                </span>
                <span className="text-[14px] font-bold text-j-muted-soft">×{h.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setColor((c) => (c + 1) % COVER_COLORS.length)}
          className="min-h-[52px] rounded-full bg-j-control text-[17px] font-bold hover:bg-j-control-hover"
        >
          {EDIT.color}
        </button>
        <button
          type="button"
          aria-expanded={editName}
          onClick={() => setEditName((e) => !e)}
          className="min-h-[52px] rounded-full bg-j-control text-[17px] font-bold hover:bg-j-control-hover"
        >
          {EDIT.name}
        </button>
      </div>
      {editName && (
        <input
          autoFocus
          aria-label="Nome sulla copertina"
          value={name}
          maxLength={14}
          onChange={(e) => setName(e.target.value)}
          className="h-[52px] w-full rounded-[16px] border-2 border-j-tertiary bg-j-note-solid px-4 text-[18px] text-white outline-none focus-visible:border-white"
        />
      )}
    </div>
  );
}
