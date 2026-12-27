import { CorrectionScreen } from "@/components/study-mvp/Study";
import { LINES_CORRECTION, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 10e · Esercizio 1: la correzione (mockup studia/24-Lezione-9d-Correzione). Come nel mockup, «il prossimo» porta alla fine.
export default function Page() {
  return <CorrectionScreen back={R.lines} data={LINES_CORRECTION} next={R.end} />;
}
