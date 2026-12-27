import type { ReactNode } from "react";
import { Washi } from "@/components/journal/Washi";

/** Serie 6b e 6d: il post-it giallo «… escono / sabato» */
export function SaturdayNote({ lead, day }: { lead: string; day: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[358px] rotate-[-1.5deg]">
      <Washi className="left-1/2 -top-3 z-10 -translate-x-1/2 rotate-2" />
      <div className="j-on-paper flex flex-col gap-2 rounded-[6px_6px_22px_6px] bg-j-postit px-5 pb-12 pt-11 text-center text-j-ink shadow-j-postit">
        <p className="text-[22px] font-bold">{lead}</p>
        <p className="text-[84px] font-extrabold leading-none tracking-[-0.02em]">{day}</p>
      </div>
    </div>
  );
}

/** La bustina piccola con la riga «Bustina: N episodi su 12» */
export function PackLine({ children, art }: { children: ReactNode; art: ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3">
      {art}
      <p className="text-[16px] text-j-muted-soft">{children}</p>
    </div>
  );
}
