import { ClassPicker } from "@/components/parent-mvp/Interactive";
import { Field, PBack, PButton, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { CHILD, CHILD_FORM as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Prima volta 2 · Per chi è (mockup genitore/27-GenB-B4-Figlio). Poi il resto è come il flusso 11, da «Cosa fa».
export default function ParentChildPage() {
  return (
    <PScreen footer={<PButton href={`${R.what}?nuovo=1`}>{T.cta}</PButton>}>
      <div className="px-5 pt-7">
        <PBack href={R.newAccount} />
      </div>
      <div className="flex flex-col gap-2 px-5 pt-[22px]">
        <PTitle size={34}>{T.title}</PTitle>
        <p className="text-[18px] leading-snug text-[#5A5070]">{T.lead}</p>
      </div>
      <div className="flex flex-col gap-[26px] px-5 pt-[30px]">
        <Field id="fn" label={T.name} defaultValue={CHILD} autoComplete="off" />
        <ClassPicker label={T.classLabel} classes={T.classes} initial={T.initial} />
      </div>
    </PScreen>
  );
}
