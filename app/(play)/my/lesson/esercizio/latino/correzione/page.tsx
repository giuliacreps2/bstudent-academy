import { CorrectionScreen } from "@/components/study-mvp/Study";
import { TO_LATIN_CORRECTION, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 10g · Esercizio 2: la correzione (mockup studia/26-Lezione-9e-Correzione). Come nel mockup, «il prossimo» porta alla fine.
export default function Page() {
  return <CorrectionScreen back={R.toLatin} data={TO_LATIN_CORRECTION} next={R.end} />;
}
