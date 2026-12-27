import type { ReactNode } from "react";
import { PBack } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, PAYMENT as T } from "@/lib/mvp/genitore";

/** Lo scontrino del pagamento (Genitore 6 e 6b) */
export function Receipt({ rows, note }: { rows: string[][]; note: string }) {
  return (
    <div className="drop-shadow-[0_10px_18px_rgba(58,32,102,.12)]">
      <div className="rounded-t-[6px] bg-white px-[22px] pb-3.5 pt-6">
        <p className="text-center text-[18px] font-extrabold">{T.brand}</p>
        <div className="my-3.5 border-y-2 border-dashed border-[#CDBDE6] py-2">
          {rows.map(([a, b]) => (
            <div key={a} className="flex items-baseline justify-between gap-3 py-1">
              <p className="text-[17px] text-[#5A5070]">{a}</p>
              <p className="text-[17px] font-bold">{b}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-[20px] font-extrabold">{T.today}</p>
          <p className="text-[54px] font-extrabold leading-none tracking-[-0.02em]">{T.zero}</p>
        </div>
        <p className="pt-3 text-[16px] leading-snug text-[#5A5070]">{note}</p>
      </div>
      {/* Il bordo strappato dello scontrino */}
      <div aria-hidden="true" className="h-2.5 bg-[linear-gradient(135deg,#fff_50%,transparent_50%),linear-gradient(225deg,#fff_50%,transparent_50%)] bg-[length:16px_10px] bg-repeat-x" />
    </div>
  );
}

export function PayHead({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-5 px-5 pt-7">
      <PBack href={R.plan} bg="#FFFFFF" />
      {children}
    </div>
  );
}

