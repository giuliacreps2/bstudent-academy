import { Brand, PButton, PScreen, PTitle, SofiaFace } from "@/components/parent-mvp/Parent";
import { DONE as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

const CONFETTI = [
  ["#7B3FF2", 24, 8, 12, -20],
  ["#F7E9A9", 14, 22, 30, 15],
  ["#F1B9D2", 18, 40, 9, 35],
  ["#FFFFFF", 16, 60, 20, -10],
  ["#F1B9D2", 24, 80, 14, 25],
  ["#7B3FF2", 16, 88, 34, -30],
  ["#F7E9A9", 20, 14, 52, 40],
  ["#FFFFFF", 14, 30, 70, -15],
  ["#FFFFFF", 16, 74, 62, 10],
  ["#F1B9D2", 18, 90, 74, -25],
] as const;

// Genitore 8 · Fatto (mockup genitore/11-GenB-6-Fatto)
export default function ParentDonePage() {
  return (
    <PScreen
      footer={
        <>
          <PButton href={R.firstDays}>{T.cta}</PButton>
          <p className="text-[15px] text-[#5A5070]">{T.note}</p>
        </>
      }
    >
      <div className="relative h-[480px] overflow-hidden rounded-b-[44px] bg-[#BDEBD3]">
        <div className="absolute left-5 top-7">
          <Brand />
        </div>
        {CONFETTI.map(([c, h, x, y, r], i) => (
          <span key={i} aria-hidden="true" className="absolute w-3 rounded-[4px]" style={{ background: c, height: h, left: `${x}%`, top: `${y + 12}%`, zIndex: 1, rotate: `${r}deg` }} />
        ))}
        <SofiaFace size={360} bg="transparent" className="absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
        <p aria-hidden="true" className="absolute bottom-2 right-[8%] rotate-[8deg] text-[92px] leading-none">
          🎒
        </p>
      </div>
      <div className="flex flex-col gap-3 px-5 pt-7">
        <PTitle size={36}>{T.title}</PTitle>
        <p className="text-[18px] leading-snug text-[#5A5070]">{T.text}</p>
      </div>
    </PScreen>
  );
}
