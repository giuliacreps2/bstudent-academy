"use client";

import { useState } from "react";
import { PrimaryAction } from "@/components/flow/Flow";
import { GRADE, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

/* Interrogazione 6b · «Che voto ti daresti?»: il numero grande e il cursore da 3 a 10 */
export function GradePicker() {
  const [grade, setGrade] = useState(GRADE.initial);
  const scale = Array.from({ length: GRADE.max - GRADE.min + 1 }, (_, i) => GRADE.min + i);
  return (
    <>
      <div className="flex flex-1 flex-col justify-center gap-[26px]">
        <p aria-hidden="true" className="text-center text-[148px] font-extrabold leading-none">
          {grade}
        </p>
        <div className="flex flex-col gap-2 px-[18px]">
          <div className="relative h-[38px] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-white rounded-full">
            <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-white/20" />
            <span
              aria-hidden="true"
              className="absolute top-1/2 size-[38px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff] shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
              style={{ left: `${((grade - GRADE.min) / (GRADE.max - GRADE.min)) * 100}%` }}
            />
            <input
              type="range"
              min={GRADE.min}
              max={GRADE.max}
              step={1}
              value={grade}
              onChange={(e) => setGrade(Number(e.target.value))}
              aria-label="Il voto che ti daresti"
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </div>
          <div aria-hidden="true" className="flex justify-between">
            {scale.map((n) => (
              <span key={n} className={`w-[38px] text-center text-[14px] ${n === grade ? "font-extrabold text-white" : "text-j-muted-soft"}`}>
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 pt-5">
        {/* TODO (backend): salvare il voto */}
        <PrimaryAction href={`${R.notice}?voto=${grade}`}>{GRADE.cta(grade)}</PrimaryAction>
      </div>
    </>
  );
}
