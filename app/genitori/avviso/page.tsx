import { Brand, PButton, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { NOTICE as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Genitore 10 · L'avviso, 2 giorni prima della fine della prova (mockup genitore/13-GenB-8-Avviso)
export default function ParentNoticePage() {
  return (
    <PScreen
      footer={
        <>
          <PButton href={R.page}>{T.yes}</PButton>
          <PButton href={R.subscription} tone="soft">
            {T.cancel}
          </PButton>
        </>
      }
    >
      <div className="px-5 pt-7">
        <Brand />
      </div>
      <div className="px-5 pt-[22px]">
        <PTitle>{T.title}</PTitle>
      </div>
      <div className="flex flex-col gap-3 px-5 pt-[22px]">
        <div className="grid grid-cols-2 gap-3">
          {T.stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 rounded-[24px] px-[18px] py-5" style={{ background: s.bg }}>
              <p className="text-[60px] font-extrabold leading-none">{s.value}</p>
              <p className="text-[17px] font-bold">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3.5 rounded-[24px] bg-[#F4EFFB] px-5 py-[18px]">
          <p aria-hidden="true" className="text-[26px]">
            {T.reviewed.emoji}
          </p>
          <div className="flex flex-col gap-px">
            <p className="text-[15px] text-[#5A5070]">{T.reviewed.label}</p>
            <p className="text-[20px] font-extrabold">{T.reviewed.title}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 px-6 pt-6">
        <h2 className="text-[22px] font-extrabold">{T.endTitle}</h2>
        <p className="text-[17px] leading-snug text-[#5A5070]">{T.endText}</p>
      </div>
    </PScreen>
  );
}
