import { CorrectionScreen } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, TRY_CORRECTION } from "@/lib/mvp/studia";

// Studia nuova 6c · La correzione, come in Versione (mockup studia/14-Lezione-6c-Correzione).
// Il mockup ha solo l'errore 1 di 3: «il prossimo» va avanti, a «Ripeti tutto».
export default function Page() {
  return <CorrectionScreen back={R.trySentences} data={TRY_CORRECTION} next={R.repeatIntro} />;
}
