"use client";

import { useEffect, useRef, useState } from "react";
import { FlowScreen, PrimaryAction, RoundButton, TertiaryAction } from "@/components/flow/Flow";
import { Bustina } from "@/components/journal/Bustina";
import { DIARY_ROUTES as R, PACK } from "@/lib/mvp/diario";

/* =====================================================================
   Diario 5 · la bustina vinta (mockup 02), 6 · lo strappo (03), 7 · lo sticker uscito (04), 7b · d'oro (05).
   Si tocca la bustina o «Strappala»: trema, si strappa la striscia in alto e lo sticker esce.
   Nel mockup la striscia si può anche tirare col dito, con suono e vibrazione: per ora c'è solo il tocco (DOMANDE.md).
   ===================================================================== */

export type PackPhase = "closed" | "shake" | "half" | "out";

export function PackOpen({ initial = "closed", gold = false }: { initial?: PackPhase; gold?: boolean }) {
  const [phase, setPhase] = useState<PackPhase>(initial);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function tear() {
    if (phase !== "closed" && phase !== "half") return;
    try {
      navigator.vibrate?.([20, 30, 60]);
    } catch {}
    if (phase === "half") return setPhase("out");
    setPhase("shake");
    timers.current.push(setTimeout(() => setPhase("half"), 540));
    timers.current.push(setTimeout(() => setPhase("out"), 1460));
  }

  const out = phase === "out";
  const t = out ? (gold ? { ...PACK.out, ...PACK.gold } : PACK.out) : PACK.closed;
  return (
    <FlowScreen
      header={
        <div className="flex justify-end">
          <RoundButton kind="close" label="Chiudi" href={R.dashboard} />
        </div>
      }
      footer={
        out ? (
          <>
            <PrimaryAction href={R.edit}>{t.cta}</PrimaryAction>
            <TertiaryAction href={R.home}>{t.later}</TertiaryAction>
          </>
        ) : (
          <>
            <PrimaryAction onClick={tear}>{t.cta}</PrimaryAction>
            <TertiaryAction href={R.home}>{t.later}</TertiaryAction>
          </>
        )
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <div aria-live="polite" className="relative flex h-[380px] w-[300px] items-center justify-center">
          <span
            aria-hidden="true"
            className={`absolute inset-0 rounded-full ${gold && out ? "bg-[radial-gradient(circle,rgba(255,214,90,.42),transparent_62%)]" : "bg-[radial-gradient(circle,rgba(220,205,242,.18),transparent_62%)]"}`}
          />
          {out ? (
            <span
              role="img"
              aria-label={gold ? "Sticker d’oro: il tempio" : "Sticker: il tempio"}
              className={`j-sticker relative text-[150px] leading-none ${gold ? "[filter:sepia(1)_saturate(5)_hue-rotate(5deg)_brightness(1.15)_drop-shadow(0_0_24px_rgba(255,214,90,.8))]" : ""}`}
            >
              {PACK.sticker}
            </span>
          ) : (
            <button type="button" aria-label="Strappa la bustina" onClick={tear} className={`relative ${phase === "shake" ? "j-wiggle" : ""}`}>
              {phase === "half" && (
                <span aria-hidden="true" className="absolute left-1/2 top-[34px] -translate-x-1/2 text-[120px] leading-none">
                  {PACK.sticker}
                </span>
              )}
              <Bustina
                width={226}
                palette="holo"
                className="rotate-[-3deg]"
                top={`transition-transform duration-500 [transform-box:fill-box] [transform-origin:center] ${phase === "half" ? "translate-x-[34px] -translate-y-[60px] rotate-[18deg]" : ""}`}
              />
            </button>
          )}
        </div>
        <h1 className="text-[34px] font-extrabold leading-tight">{t.title}</h1>
        <p className="text-[18px] text-j-muted-soft">{t.text}</p>
      </div>
    </FlowScreen>
  );
}
