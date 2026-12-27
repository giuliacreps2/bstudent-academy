"use client";

import { useId, useState } from "react";
import { GOAL } from "@/lib/mvp/versione";

/* Versione 1 · «Che voto vuoi prendere?»: il numero grande e la barra da 3 a 10 (mockup 01-Main).
   È un input range: frecce e Home/Fine da tastiera. Solo voti interi, come nella scala del mockup. */

export function GoalPicker() {
  const id = useId();
  const [grade, setGrade] = useState(GOAL.initial);
  const min = GOAL.grades[0];
  const max = GOAL.grades[GOAL.grades.length - 1];
  const pct = ((grade - min) / (max - min)) * 100;
  return (
    <div className="flex flex-1 flex-col justify-center gap-[26px]">
      <p aria-hidden="true" className="text-center text-[148px] font-extrabold leading-none">
        {grade}
      </p>
      <div className="flex flex-col gap-2 px-[18px]">
        <label htmlFor={id} className="sr-only">
          {GOAL.title}
        </label>
        <div className="relative h-[38px]">
          <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-white/20" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 size-[38px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fff] shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
            style={{ left: `${pct}%` }}
          />
          <input
            id={id}
            type="range"
            min={min}
            max={max}
            step={1}
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value))}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
        </div>
        <div aria-hidden="true" className="flex justify-between">
          {GOAL.grades.map((g) => (
            <span key={g} className={`w-[38px] text-center text-[14px] ${g === grade ? "font-extrabold text-white" : "text-j-muted-soft"}`}>
              {g}
            </span>
          ))}
        </div>
      </div>
      <p className="text-center text-[17px] leading-snug text-j-muted-soft">
        {GOAL.advice[0]}
        <br />
        {GOAL.advice[1]}
      </p>
    </div>
  );
}
