import { ChangesPicker } from "@/components/parent-mvp/Interactive";
import { Brand, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { END_BETA as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Genitore 13 · Fine beta: cosa è cambiato (mockup genitore/19-GenB-11-Domanda)
export default function ParentEndBetaPage() {
  return (
    <PScreen bg="#F7D9E6">
      <div className="px-5 pt-7">
        <Brand />
      </div>
      <div className="flex flex-col gap-2.5 px-5 pt-[26px]">
        <PTitle size={36}>{T.title}</PTitle>
        <p className="text-[18px] text-[#5A5070]">{T.lead}</p>
      </div>
      <ChangesPicker options={T.options} cta={T.cta} href={R.endBetaPrice} />
    </PScreen>
  );
}
