import { PButton, PScreen } from "@/components/parent-mvp/Parent";
import { PayHead, Receipt } from "@/components/parent-mvp/Receipt";
import { PARENT_ROUTES as R, PAYMENT as T } from "@/lib/mvp/genitore";

// Genitore 6b · Il pagamento nella beta, senza carta (mockup genitore/08-GenB-5b-Beta)
export default function ParentBetaPaymentPage() {
  return (
    <PScreen bg="#F1EBF9" footer={<PButton href={R.consents}>{T.cta}</PButton>}>
      <PayHead>
        <Receipt rows={T.rowsBeta} note={T.noteBeta} />
      </PayHead>
    </PScreen>
  );
}
