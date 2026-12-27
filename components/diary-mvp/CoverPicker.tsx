"use client";

import { useState } from "react";
import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { DiaryCover } from "@/components/diary-mvp/DiaryCover";
import { COVER, COVER_COLORS, DIARY_ROUTES as R, NAME } from "@/lib/mvp/diario";

/* Diario 1 · La copertina (mockup 01): colore e nome, subito dopo l'avatar. Si può saltare.
   TODO (backend): salvare colore e nome. */
export function CoverPicker() {
  const [k, setK] = useState(0);
  const [name, setName] = useState(NAME);
  return (
    <FlowScreen
      gap="gap-6"
      footer={
        <>
          <PrimaryAction href={R.home}>{COVER.cta}</PrimaryAction>
          <TertiaryAction href={R.dashboard}>{COVER.later}</TertiaryAction>
        </>
      }
    >
      <h1 className="text-[30px] font-extrabold leading-tight">{COVER.title}</h1>
      <div className="flex justify-center">
        <DiaryCover color={COVER_COLORS[k]} name={name} />
      </div>
      <div role="radiogroup" aria-label={COVER.colors} className="flex flex-wrap justify-center gap-x-3.5 gap-y-2.5 px-6">
        {COVER_COLORS.map((c, i) => (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={i === k}
            aria-label={c.name}
            onClick={() => setK(i)}
            className={`size-11 rounded-full ${i === k ? "outline outline-[3px] outline-offset-[3px] outline-white" : ""} ${"dark" in c ? "border-[1.5px] border-white/40" : ""}`}
            style={{ background: c.color }}
          />
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="nome" className="text-[15px] font-bold">
          {COVER.label}
        </label>
        <input
          id="nome"
          value={name}
          maxLength={14}
          onChange={(e) => setName(e.target.value)}
          className="h-[52px] w-full rounded-[16px] border-2 border-j-tertiary bg-j-note-solid px-4 text-[18px] text-white outline-none focus-visible:border-white"
        />
      </div>
    </FlowScreen>
  );
}
