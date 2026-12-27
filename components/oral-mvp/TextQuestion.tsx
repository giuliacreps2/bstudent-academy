"use client";

import { useState } from "react";
import { DarkCard } from "@/components/flow/Flow";
import { VoiceCircle } from "@/components/flow/VoiceCircle";
import { TEXT_QUESTIONS as Q } from "@/lib/mvp/interrogazione";

/* Interrogazione 3b «Pensaci» e 3c «Dillo a voce» (mockup 06 e 07).
   «Dove si trova nel testo» apre la frase con la parola in azzurro; aperta, il cerchio diventa «Dillo a voce». */

export function TextQuestion({ initialOpen = false }: { initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  return (
    <>
      <DarkCard as="section" labelledBy="domanda" className="overflow-hidden rounded-[28px]">
        <div className="flex flex-col gap-2 px-[22px] py-6">
          <p className="text-[15px] font-bold text-j-muted-soft">{Q.label}</p>
          <h1 id="domanda" className="text-[29px] font-extrabold leading-tight">
            {Q.question}
          </h1>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="dove"
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-[52px] w-full items-center justify-between border-t border-j-hairline px-[22px] text-left text-[16px] font-bold hover:bg-white/5"
        >
          <span>{Q.where}</span>
          <span aria-hidden="true">{open ? "▴" : "▾"}</span>
        </button>
        {open && (
          <div id="dove" className="j-on-paper bg-j-paper px-[22px] pb-5 pt-[18px] text-j-ink">
            <p lang="la" className="text-[21px] leading-[1.5]">
              {Q.excerpt.before}
              <mark className="rounded-[6px] bg-j-latin px-1 py-px text-j-ink">{Q.excerpt.word}</mark>
              {Q.excerpt.after}
            </p>
          </div>
        )}
      </DarkCard>
      <VoiceCircle mode={open ? "speak" : "think"} />
    </>
  );
}
