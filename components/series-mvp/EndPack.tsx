"use client";

import { useEffect, useRef, useState } from "react";
import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { Bustina } from "@/components/journal/Bustina";
import { END, SERIES_ROUTES as R } from "@/lib/mvp/serie";

/* Serie 6c · Serie finita (mockup serie/11-Serie-6b-Fine): la bustina verde e azzurra.
   Si tocca la bustina o «Strappala»: trema, si strappa ed esce lo sticker (🛡️).
   Nel mockup si può anche tirare di lato col dito, con suono e vibrazione: per ora c'è solo il tocco (DOMANDE.md). */

type Phase = "closed" | "shake" | "open";

export function EndPack() {
  const [phase, setPhase] = useState<Phase>("closed");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function tear() {
    if (phase !== "closed") return;
    setPhase("shake");
    try {
      navigator.vibrate?.([20, 30, 60]);
    } catch {}
    timer.current = setTimeout(() => setPhase("open"), 540);
  }
  const t = phase === "open" ? END.open : END.closed;
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Chiudi", href: R.cover }} eyebrow={END.eyebrow} />}
      footer={
        <>
          {phase === "open" ? <PrimaryAction href={R.diary}>{t.cta}</PrimaryAction> : <PrimaryAction onClick={tear}>{t.cta}</PrimaryAction>}
          <div className="flex flex-wrap justify-center gap-x-4">
            <TertiaryAction href={R.diary}>{t.later}</TertiaryAction>
            <TertiaryAction href={R.words}>{END.words}</TertiaryAction>
          </div>
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
        <div aria-live="polite" className="flex h-[380px] w-[300px] items-center justify-center">
          {phase === "open" ? (
            <span role="img" aria-label="Sticker: lo scudo" className="text-[150px] leading-none">
              {END.sticker}
            </span>
          ) : (
            <button type="button" aria-label="Strappa la bustina" onClick={tear} className={`rotate-[-4deg] ${phase === "shake" ? "j-wiggle" : ""}`}>
              <Bustina width={210} palette="mint" />
            </button>
          )}
        </div>
        <h1 className="text-[34px] font-extrabold leading-tight">{t.title}</h1>
        <p className="text-[18px] text-j-muted-soft">{t.text}</p>
      </div>
    </FlowScreen>
  );
}
