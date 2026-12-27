import Link from "next/link";
import { FlowHeader, FlowScreen, TertiaryAction } from "@/components/flow/Flow";
import { METHOD_VIDEO as M, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 2 · Prima il metodo (mockup versione/02-Versione-2-Prima): il quaderno rosa «Come si affronta»
export default function VersionBeforePage() {
  return (
    <FlowScreen
      gap="gap-6"
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.goal }} eyebrow={M.eyebrow} />}
      footer={<TertiaryAction href={R.context}>{M.skip}</TertiaryAction>}
    >
      <div className="flex flex-1 items-center justify-center">
        {/* Il quaderno rosa ad anelli, leggermente ruotato (rosa = «Come si affronta», DECISIONI) */}
        <div aria-hidden="true" className="flex h-[290px] w-[238px] -rotate-[5deg] overflow-hidden rounded-[9px_26px_26px_9px] bg-[#F0B4D0] shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
          <div className="flex w-[38px] flex-col items-center justify-around bg-[#B24A84] py-6">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-5 rounded-full border-4 border-white" />
            ))}
          </div>
          <div className="flex flex-1 flex-col justify-center gap-[17px] px-[17px]">
            <span className="text-center text-[107px] leading-none">{M.emoji}</span>
            <span className="rounded-[12px] bg-[#fff] px-3.5 py-3 text-center text-[25px] font-extrabold leading-tight text-j-ink">{M.title}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[30px] font-extrabold leading-tight">{M.title}</h1>
          <p className="text-[16px] text-j-muted-soft">{M.meta}</p>
        </div>
        <Link
          href={R.video}
          aria-label="Guarda il video"
          className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#fff] pl-1 text-[22px] text-j-night"
        >
          <span aria-hidden="true">▶</span>
        </Link>
      </div>
    </FlowScreen>
  );
}
