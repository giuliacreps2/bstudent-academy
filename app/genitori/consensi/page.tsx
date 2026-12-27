import { ConsentList } from "@/components/parent-mvp/Interactive";
import { PBack, PLink, PScreen } from "@/components/parent-mvp/Parent";
import { CONSENTS as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Genitore 7 · I consensi, dopo il pagamento (mockup genitore/09-GenB-3-Consensi).
// Senza «Usare BStudent» Sofia non può iniziare: «Autorizzo» resta spento finché non è acceso.
export default function ParentConsentsPage() {
  return (
    <PScreen bg="#F1EBF9" className="px-5 pt-7">
      <PBack href={R.paymentBeta} bg="#FFFFFF" />
      <ConsentList
        items={T.items}
        initial={[false, false, false]}
        cta={T.cta}
        href={R.done}
        requiredFirst
        dashed
        card="relative mt-6 rounded-[6px_6px_24px_6px] bg-white px-[22px] pb-7 pt-[38px] shadow-[0_10px_24px_rgba(58,32,102,.10)]"
        head={
          <>
            <span aria-hidden="true" className="absolute -top-3 left-1/2 h-[26px] w-[110px] -translate-x-1/2 -rotate-2 bg-[repeating-linear-gradient(90deg,#DCCDF2_0_10px,#EDBFD6_10px_20px)] opacity-90" />
            <div className="mb-[18px] flex flex-col gap-1 border-b-2 border-dashed border-[#DDD3EC] pb-[18px]">
              <p className="text-[14px] font-extrabold uppercase tracking-[0.1em] text-[#3A2066]">{T.label}</p>
              <h1 className="text-[30px] font-extrabold leading-tight">{T.title}</h1>
            </div>
          </>
        }
      >
        <PLink href={R.consentDoubts}>{T.ask}</PLink>
      </ConsentList>
    </PScreen>
  );
}
