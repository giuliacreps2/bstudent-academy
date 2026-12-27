"use client";

import { useState } from "react";
import { DarkCard, FlowHeader, FlowScreen, FlowTitle, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { Popup } from "@/components/flow/Popup";
import { CakeHalf, CakeWhole } from "@/components/version-mvp/Cakes";
import { CAKES, SENTENCES, TIME_UP as T, VERSION_ROUTES as R } from "@/lib/mvp/versione";

/* Versione 3c · Tempo scaduto (mockup 11) e 3d · il pop-up delle due torte (mockup 12).
   «Guarda la differenza» apre il pop-up comune; «Ho capito» lo chiude. */

export function TimeUpScreen({ cakesOpen = false }: { cakesOpen?: boolean }) {
  const [open, setOpen] = useState(cakesOpen);
  const n = SENTENCES.length;
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={
        <FlowHeader
          lead={{ kind: "pause", label: "Metti in pausa", href: R.home }}
          step={{ label: `Frase ${n} di ${n}`, value: 1, max: 1, timer: "0:00", timeUp: true }}
          aa
        />
      }
      footer={
        <>
          <PrimaryAction href={`${R.translate}?recupero=1`}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.reread}>{T.stop}</TertiaryAction>
        </>
      }
    >
      <DarkCard className="flex flex-col items-center gap-1 rounded-j-sheet px-5 pb-6 pt-[26px]">
        <p className="text-[112px] font-extrabold leading-none">{T.extra}</p>
        <p className="text-[18px] font-bold">{T.extraLabel}</p>
      </DarkCard>
      <FlowTitle size="md" lead={T.lead}>
        {T.title}
      </FlowTitle>
      <DarkCard className="flex gap-4 px-5 py-[22px]">
        <p aria-hidden="true" className="text-[44px] leading-none">
          {T.cake.emoji}
        </p>
        <div className="flex flex-col items-start gap-1.5">
          <p className="text-[19px] font-extrabold leading-snug">{T.cake.title}</p>
          <p className="text-[16px] leading-snug text-j-muted-soft">{T.cake.text}</p>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="min-h-11 text-[16px] font-bold text-j-tertiary underline underline-offset-4 hover:text-white"
          >
            {T.cake.link}
          </button>
        </div>
      </DarkCard>

      <Popup open={open} onClose={() => setOpen(false)} title={CAKES.title}>
        {[
          { art: <CakeWhole />, ...CAKES.good },
          { art: <CakeHalf />, ...CAKES.bad },
        ].map((c) => (
          <div key={c.title} className="flex items-center gap-3.5">
            {c.art}
            <div className="flex flex-col gap-1">
              <h3 className="text-[19px] font-extrabold leading-tight">{c.title}</h3>
              <p className="text-[16px] leading-snug text-j-muted-soft">{c.text}</p>
            </div>
          </div>
        ))}
        <PrimaryAction onClick={() => setOpen(false)}>{CAKES.ok}</PrimaryAction>
      </Popup>
    </FlowScreen>
  );
}
