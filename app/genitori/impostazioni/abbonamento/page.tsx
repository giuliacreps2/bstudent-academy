import { PBack, PButton, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, SUBSCRIPTION as T } from "@/lib/mvp/genitore";

// Genitore 12b · Abbonamento (mockup genitore/16-GenB-10b-Abbonamento). «Disdici» è solo l'aspetto: TODO backend.
export default function ParentSubscriptionPage() {
  return (
    <PScreen
      footer={
        <PButton tone="soft">
          {T.cta}
        </PButton>
      }
    >
      <div className="flex items-center gap-3 px-5 pt-7">
        <PBack href={R.settings} />
        <PTitle size={28}>{T.title}</PTitle>
      </div>
      <div className="px-5 pt-[22px]">
        <div className="flex flex-col gap-1 rounded-[24px] bg-[#F7E9A9] p-6">
          <p className="text-[17px] font-bold">{T.now}</p>
          <p className="text-[72px] font-extrabold leading-none tracking-[-0.02em]">{T.price}</p>
          <p className="text-[17px] font-bold">{T.until}</p>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 px-6 pt-[26px]">
        <h2 className="text-[20px] font-extrabold">{T.from.title}</h2>
        <p className="text-[17px] leading-snug text-[#5A5070]">{T.from.text}</p>
        <span aria-hidden="true" className="my-3.5 h-px bg-[#DDD3EC]" />
        <h2 className="text-[20px] font-extrabold">{T.cancel.title}</h2>
        <p className="text-[17px] leading-snug text-[#5A5070]">{T.cancel.text}</p>
      </div>
    </PScreen>
  );
}
