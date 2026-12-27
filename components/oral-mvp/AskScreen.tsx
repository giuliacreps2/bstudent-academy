"use client";

import { useEffect, useState } from "react";
import { FlowHeader, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { Button } from "@/components/journal/Button";
import { Prof, PROF_BG } from "@/components/journal/Prof";
import { ASK, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

/* =====================================================================
   Interrogazione 5c, 5d, 5e e «computer» (mockup 13, 14, 15, 21): la domanda della prof, 6 secondi per iniziare.
   - think: il cerchio intorno alla prof si consuma in 6 secondi (bianco, poi arancione, poi rosso);
     sotto «Pensaci» e le tre parole che si alternano: Respira, Scegli una parola, Parti da quella.
   - silence (5d): finiti i 6 secondi il cerchio è rosso, la prof preoccupata: «Allora? Ti ascolto.» e «Mantieni la calma».
   - harder (5e): se tace ancora, domanda più difficile e prof arrabbiata; i 6 secondi ripartono.
   L'app non ascolta ancora la voce (DECISIONI): «Ho risposto» lo tocca il ragazzo.
   Da 1024px la prof a sinistra e la domanda a destra.
   ===================================================================== */

export type AskPhase = "think" | "silence" | "harder";

const RING = { white: "#FFFFFF", orange: "#F7A34B", red: "#FF6B5B" };

function Ring({ size, left, color, mood }: { size: number; left: number; color: string; mood: "calm" | "worried" | "angry" }) {
  const stroke = Math.round(size * 0.05);
  const r = size / 2 - stroke / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg aria-hidden="true" width={size} height={size} className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - left)}
          className="transition-[stroke-dashoffset] duration-1000 ease-linear motion-reduce:transition-none"
        />
      </svg>
      <div className="absolute rounded-full bg-j-night" style={{ inset: stroke }} />
      <Prof mood={mood} bg={PROF_BG[mood]} size={size - stroke * 3.4} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" label="La prof" />
    </div>
  );
}

export function AskScreen({ initial = "think" }: { initial?: AskPhase }) {
  const [phase, setPhase] = useState<AskPhase>(initial);
  const [left, setLeft] = useState(initial === "silence" ? 0 : ASK.seconds);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => {
      if (left > 0) setLeft((s) => s - 1);
      else if (phase === "think") setPhase("silence");
      else if (phase === "silence") {
        setPhase("harder");
        setLeft(ASK.seconds);
      }
    }, phase === "silence" && left === 0 ? 6000 : 1000);
    return () => clearTimeout(t);
  }, [left, phase]);

  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % ASK.words.length), 2000);
    return () => clearInterval(t);
  }, []);

  const q = phase === "harder" ? ASK.questions.harder : ASK.questions.ask;
  const mood = phase === "silence" ? "worried" : phase === "harder" ? "angry" : "calm";
  const color = phase === "silence" ? RING.red : left > 4 ? RING.white : left > 2 ? RING.orange : RING.red;
  const ringLeft = phase === "silence" ? 1 : left / ASK.seconds;
  const step = { label: `Domanda ${q.n} di ${ASK.total}`, value: q.n, max: ASK.total };

  const prompt = (
    <>
      {phase === "silence" && <span className="mb-1 block text-[18px] font-bold">{ASK.silencePrompt}</span>}
      {q.text}
    </>
  );
  const below =
    phase === "silence" ? (
      <div role="status" className="flex flex-col gap-2 text-center">
        <p className="text-[34px] font-extrabold leading-tight lg:text-[44px]">{ASK.calm.title}</p>
        <p className="text-[18px] text-j-muted-soft">{ASK.calm.text}</p>
      </div>
    ) : (
      <div className="flex flex-col gap-1.5 text-center">
        <p className="text-[17px] font-bold text-j-muted-soft">{ASK.think}</p>
        <p aria-live="polite" className="text-[34px] font-extrabold leading-tight lg:text-[44px]">
          {ASK.words[word]}
        </p>
        <p className="sr-only" role="timer">
          {left} secondi per iniziare
        </p>
      </div>
    );

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-[560px] flex-col gap-[22px] lg:max-w-[1120px] lg:gap-7">
      <FlowHeader lead={{ kind: "close", label: "Esci", href: R.method }} step={step} />

      {/* Telefono */}
      <div className="flex flex-1 flex-col items-center gap-[22px] lg:hidden">
        <Ring size={226} left={ringLeft} color={color} mood={mood} />
        <div className="j-on-paper relative w-full rounded-[28px] bg-j-postit px-6 py-7 text-center text-j-ink">
          <span aria-hidden="true" className="absolute -top-3 left-1/2 size-6 -translate-x-1/2 rotate-45 bg-j-postit" />
          <h1 className="relative text-[26px] font-extrabold leading-tight">{prompt}</h1>
        </div>
        <div className="flex flex-1 items-center">{below}</div>
        <div className="flex w-full flex-col items-center gap-2">
          <PrimaryAction href={R.report}>{ASK.answered}</PrimaryAction>
          <TertiaryAction href={R.report}>{ASK.dontKnow}</TertiaryAction>
        </div>
      </div>

      {/* Computer */}
      <div className="hidden items-start gap-14 lg:flex">
        <div className="pt-14">
          <Ring size={336} left={ringLeft} color={color} mood={mood} />
        </div>
        <div className="flex flex-1 flex-col gap-7">
          <div className="j-on-paper rounded-[36px] bg-j-postit px-12 py-11 text-j-ink">
            <h1 className="text-[40px] font-extrabold leading-tight">{prompt}</h1>
          </div>
          <div className="py-[34px]">{below}</div>
          <div className="flex justify-center gap-4">
            <Button href={R.report} className="min-h-[52px] text-[17px]">
              {ASK.answered}
            </Button>
            <Button href={R.report} variant="secondary" className="min-h-[52px] text-[17px]">
              {ASK.dontKnow}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
