import { Brand, PButton, PScreen, PTitle, SofiaFace } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, SOFIA } from "@/lib/mvp/genitore";

// Genitore 1 · Sofia vuole prepararsi (mockup genitore/01-GenB-1-Sofia): ci arriva dalla mail di Sofia
export default function ParentSofiaPage() {
  return (
    <PScreen
      footer={
        <>
          <PButton href={R.account}>{SOFIA.yes}</PButton>
          <PButton href={R.doubts} tone="soft">
            {SOFIA.ask}
          </PButton>
        </>
      }
    >
      <div className="relative h-[440px] overflow-hidden rounded-b-[44px] bg-[#DCCDF2]">
        <div className="absolute left-5 top-7 z-10">
          <Brand />
        </div>
        <SofiaFace size={390} className="absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
      </div>
      <div className="flex flex-col gap-3 px-5 pt-7">
        <PTitle>{SOFIA.title}</PTitle>
        <p className="text-[18px] leading-snug text-[#5A5070]">{SOFIA.text}</p>
      </div>
    </PScreen>
  );
}
