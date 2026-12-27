"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Prof, type ProfWho } from "@/components/journal/Prof";
import { DarkCard, Label, StepBar } from "@/components/flow/Flow";
import { Washi } from "@/components/journal/Washi";

/* =====================================================================
   Video delle spiegazioni (Versione 2b, Studia 3/4/5; mockup 27/12/2026).
   Struttura tipo Spotify con la grafica di BStudent (DECISIONI): copertina sempre con lo
   stesso modello — foto con il washi, fondo rosa, un'emoji grande e la prof nel tondo verde —
   poi la barra del tempo, ↺ 10 · pausa · 10 ↻ e, se c'è, la trascrizione.
   Il video vero non c'è ancora: il tasto alterna pausa e play, la barra è quella di esempio.
   ===================================================================== */

export interface TranscriptLine {
  text: string;
  /** La frase che si sta ascoltando: bianca e in grassetto */
  current?: boolean;
}

export function VideoPlayer({
  emoji,
  title,
  subtitle,
  elapsed,
  total,
  progress,
  coverHeight = 236,
  profWho = "prof",
  transcript,
  big = false,
  nextHref,
  footer,
}: {
  emoji: string;
  /** «Come si affronta»: sotto la copertina, dentro la foto */
  title?: string;
  subtitle?: string;
  /** «0:46» */
  elapsed: string;
  /** «2:00» */
  total: string;
  /** Da 0 a 100 */
  progress: number;
  coverHeight?: number;
  profWho?: ProfWho;
  transcript?: TranscriptLine[];
  /** Tasto play grande (76) invece di 68 */
  big?: boolean;
  /** Come nei mockup di Studia: il tasto della pausa porta alla schermata dopo (finché non c'è il video vero) */
  nextHref?: string;
  /** Sotto i comandi, es. «Leggi la trascrizione» */
  footer?: ReactNode;
}) {
  const [playing, setPlaying] = useState(true);
  return (
    <div className="flex flex-col gap-[22px]">
      <figure className="relative mx-1 -rotate-[0.6deg] rounded-[6px_6px_22px_6px] bg-j-note-solid px-3.5 pb-5 pt-3.5 shadow-j-paper">
        <Washi className="left-1/2 -top-3 z-10 -translate-x-1/2 rotate-1" />
        <div
          className="relative overflow-hidden rounded-[4px] bg-[#F0B4D0] text-j-ink"
          style={{ height: coverHeight }}
        >
          <span aria-hidden="true" className="absolute left-[8%] top-[10%] z-10 text-[104px] leading-none">
            {emoji}
          </span>
          <Prof who={profWho} size={Math.round(coverHeight * 0.72)} className="absolute bottom-[4%] right-[4%]" label="La prof, disegno provvisorio" />
        </div>
        {title && (
          <figcaption className="px-1 pt-4">
            <p className="text-[26px] font-extrabold leading-tight">{title}</p>
            {subtitle && <p className="pt-1 text-[16px] text-j-muted-soft">{subtitle}</p>}
          </figcaption>
        )}
      </figure>

      <div className="flex flex-col gap-2">
        <StepBar value={progress} max={100} label={`Video: ${elapsed} di ${total}`} thin />
        <div className="flex justify-between text-[14px] text-j-muted-soft">
          <span>{elapsed}</span>
          <span>{total}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-[30px]">
        <button type="button" aria-label="Indietro di 10 secondi" className="min-h-11 px-2 text-[19px] font-bold">
          <span aria-hidden="true">↺ 10</span>
        </button>
        {nextHref ? (
          <Link
            href={nextHref}
            aria-label="Pausa"
            className={`flex items-center justify-center rounded-full bg-[#fff] text-[22px] text-j-night ${big ? "size-[76px]" : "size-[68px]"}`}
          >
            <span aria-hidden="true">❚❚</span>
          </Link>
        ) : (
          <button
            type="button"
            aria-label={playing ? "Pausa" : "Riproduci"}
            onClick={() => setPlaying((p) => !p)}
            className={`flex items-center justify-center rounded-full bg-[#fff] text-[22px] text-j-night ${big ? "size-[76px]" : "size-[68px]"}`}
          >
            <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
          </button>
        )}
        <button type="button" aria-label="Avanti di 10 secondi" className="min-h-11 px-2 text-[19px] font-bold">
          <span aria-hidden="true">10 ↻</span>
        </button>
      </div>

      {transcript && (
        <DarkCard className="flex flex-col gap-2.5 px-5 py-[18px]">
          <Label>Trascrizione</Label>
          {transcript.map((line) => (
            <p
              key={line.text}
              aria-current={line.current ? "true" : undefined}
              className={`text-[16px] leading-snug ${line.current ? "font-semibold text-white" : "text-j-tertiary"}`}
            >
              {line.text}
            </p>
          ))}
        </DarkCard>
      )}
      {footer}
    </div>
  );
}
