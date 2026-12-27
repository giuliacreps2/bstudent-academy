import { PlanPicker } from "@/components/parent-mvp/Interactive";
import { PBack, PLink, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, PLANS as T } from "@/lib/mvp/genitore";

// Genitore 13b · Fine beta: il doppio prezzo (mockup genitore/20-GenB-11b-Prezzo).
// Nella beta il mensile è già scelto e si va al pagamento senza carta (DECISIONI).
export default function Page() {
  return (
    <PScreen>
      <div className="px-5 pt-7">
        <PBack href={R.endBeta} />
      </div>
      <div className="px-5 pt-[18px]">
        <PTitle>{T.titleEnd}</PTitle>
      </div>
      <PlanPicker initial={null} href={R.page} cta={T.ctaEnd}>
        <PLink href={R.page}>{T.stop}</PLink>
      </PlanPicker>
    </PScreen>
  );
}
