import { Field, OrLine, PButton, PScreen } from "@/components/parent-mvp/Parent";
import { PayHead, Receipt } from "@/components/parent-mvp/Receipt";
import { PARENT_ROUTES as R, PAYMENT as T } from "@/lib/mvp/genitore";

// Genitore 6 · Il pagamento (mockup genitore/05-GenB-5-Pagamento). Solo l'aspetto: il pagamento vero è del backend.
export default function ParentPaymentPage() {
  return (
    <PScreen
      bg="#F1EBF9"
      footer={
        <>
          <PButton href={R.consents}>{T.cta}</PButton>
          <p className="text-[15px] text-[#5A5070]">{T.warn}</p>
        </>
      }
    >
      <PayHead>
        <Receipt rows={T.rows} note={T.note} />
        <PButton tone="night">{T.gpay}</PButton>
        <OrLine>{T.card}</OrLine>
      </PayHead>
      <div className="flex flex-col gap-3.5 px-5 pt-3.5">
        <Field id="nc" label={T.number} placeholder="0000 0000 0000 0000" autoComplete="off" />
        <div className="grid grid-cols-2 gap-3">
          <Field id="sc" label={T.expiry} placeholder="MM/AA" autoComplete="off" />
          <Field id="cv" label={T.cvc} placeholder="123" autoComplete="off" />
        </div>
      </div>
    </PScreen>
  );
}
