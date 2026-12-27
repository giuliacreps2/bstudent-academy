import type { ReactNode } from "react";
import { Prof } from "@/components/journal/Prof";
import { PBack, PButton, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, WHAT as T } from "@/lib/mvp/genitore";

function Polaroid({ bg, tilt, children }: { bg: string; tilt: string; children: ReactNode }) {
  return (
    <div className="relative size-[136px] shrink-0 rounded-[6px_6px_18px_6px] shadow-[0_10px_22px_rgba(23,17,45,.16)]" style={{ background: bg, rotate: tilt }}>
      <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-5 w-[70px] -translate-x-1/2 rotate-2 bg-[repeating-linear-gradient(90deg,#DCCDF2_0_10px,#EDBFD6_10px_20px)] opacity-90" />
      {children}
    </div>
  );
}

// Genitore 4 · Cosa fa BStudent (mockup genitore/04-GenB-4-Cosa-fa)
export default function ParentWhatPage() {
  const art = [
    <Polaroid key="v" bg="#F1B9D2" tilt="-3deg">
      <Prof size={96} className="absolute bottom-3 right-2" />
      <span aria-hidden="true" className="absolute left-4 top-[42px] z-10 flex size-11 items-center justify-center rounded-full bg-white text-[15px]">
        ▶
      </span>
    </Polaroid>,
    <Polaroid key="c" bg="#F5F0E5" tilt="2deg">
      <div className="px-3 pt-7 text-[#2A2140]">
        <p className="text-[15px] font-semibold leading-snug">
          {T.correction.text}
          <s className="text-[#B3261E]">{T.correction.wrong}</s>
        </p>
        <p className="text-[19px] font-extrabold text-[#B3261E]">{T.correction.right}</p>
      </div>
    </Polaroid>,
    <Polaroid key="d" bg="#FFFFFF" tilt="-2deg">
      <p className="rounded-t-[6px] bg-[#B3261E] pb-2 pt-4 text-center text-[14px] font-extrabold text-white">{T.date.month}</p>
      <p className="text-center text-[50px] font-extrabold leading-none">{T.date.day}</p>
      <p className="text-center text-[15px] font-bold text-[#5A5070]">{T.date.label}</p>
    </Polaroid>,
  ];
  return (
    <PScreen footer={<PButton href={R.trial}>{T.cta}</PButton>}>
      <div className="px-5 pt-7">
        <PBack href={R.account} />
      </div>
      <div className="px-5 pt-[18px]">
        <PTitle>{T.title}</PTitle>
      </div>
      <ul className="flex flex-col gap-[30px] px-5 pt-[30px]">
        {T.items.map((it, i) => (
          <li key={it.title} className={`flex items-center gap-[22px] ${i === 1 ? "flex-row-reverse" : ""}`}>
            {art[i]}
            <div className="flex flex-col gap-1">
              <h2 className="text-[22px] font-extrabold leading-tight">{it.title}</h2>
              <p className="text-[17px] leading-snug text-[#5A5070]">{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </PScreen>
  );
}
