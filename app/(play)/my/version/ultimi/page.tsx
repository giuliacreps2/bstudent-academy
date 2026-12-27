import { TranslateScreen } from "@/components/version-mvp/TranslateScreen";
import { TRANSLATE_STATES } from "@/lib/mvp/versione";

// Versione 3b · Ultimi 3 minuti (mockup versione/10-Versione-3b3-Ultimi)
export default function Page() {
  return <TranslateScreen initial={TRANSLATE_STATES.lastMinutes} />;
}
