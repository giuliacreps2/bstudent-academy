import { PlanPicker } from "@/components/parent-mvp/Interactive";
import { PBack, PScreen, PTitle } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, PLANS as T } from "@/lib/mvp/genitore";

// Genitore 5b · Il doppio prezzo: sceglie prima di pagare (mockup genitore/06-GenB-2b-Scelta).
// Nella beta il mensile è già scelto e si va al pagamento senza carta (DECISIONI).
export default function Page() {
  return (
    <PScreen>
      <div className="px-5 pt-7">
        <PBack href={R.trial} />
      </div>
      <div className="px-5 pt-[18px]">
        <PTitle>{T.title}</PTitle>
      </div>
      <PlanPicker initial={"m"} href={R.paymentBeta} cta={T.cta}>
        <p className="text-[15px] text-[#5A5070]">{T.today}</p>
      </PlanPicker>
    </PScreen>
  );
}
