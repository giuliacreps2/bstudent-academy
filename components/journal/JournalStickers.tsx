"use client";

import Link from "next/link";
import { useId } from "react";
import { Bustina } from "@/components/journal/Bustina";
import { Note } from "@/components/journal/Note";
import type { HomeSticker } from "@/lib/mvp/home";

/* =====================================================================
   Card «I tuoi sticker» della Home (mockup/home/sticker-*, 27/12/2026): sta sopra lo zaino.
   Gli sticker presi si vedono pieni, gli altri come sagoma tratteggiata con il conto;
   con `fill` (Diario · Home, mockup diario/10-Home-Bustine) al posto della sagoma c'è la bustina a step.
   Se tocchi uno sticker lo zaino si muove (evento BACKPACK_WIGGLE, lo ascolta JBackpack).
   ===================================================================== */

export const BACKPACK_WIGGLE = "j-backpack-wiggle";

export function JStickers({ stickers }: { stickers: HomeSticker[] }) {
  const id = useId();
  const wiggle = () => window.dispatchEvent(new Event(BACKPACK_WIGGLE));
  return (
    <Note labelId={`${id}-titolo`} className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id={`${id}-titolo`} className="text-[20px] font-extrabold leading-tight">
          <span aria-hidden="true">✨&nbsp;</span>I tuoi sticker
        </h2>
        <Link
          href="/my/diary"
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-j-tertiary underline underline-offset-4 hover:text-j-on-night"
        >
          Apri il diario
        </Link>
      </div>
      <ul className="grid grid-cols-3 gap-2">
        {stickers.map((s) => (
          <li key={s.name}>
            <button
              type="button"
              onClick={wiggle}
              className="flex w-full flex-col items-center gap-1 rounded-j-note py-1 text-center hover:bg-white/5"
            >
              {!s.taken && s.fill !== undefined ? (
                <span aria-hidden="true" className="flex h-[76px] items-center justify-center">
                  <Bustina width={50} palette={s.name === "Battaglie" ? "mint" : "holo"} fill={s.fill} />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className={`flex size-[60px] items-center justify-center text-[40px] leading-none ${
                    s.taken ? "j-sticker" : "rounded-[14px] border-2 border-dashed border-j-on-night-muted/70 text-[30px] opacity-60 grayscale-[35%]"
                  }`}
                >
                  {s.emoji}
                </span>
              )}
              <span className="mt-1 text-[15px] font-bold leading-tight">{s.name}</span>
              <span className="text-[13px] text-j-on-night-muted">
                <span className="sr-only">{s.taken ? "sticker" : "sticker da trovare"}: </span>
                {s.status}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Note>
  );
}
