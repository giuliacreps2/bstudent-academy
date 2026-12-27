import { TranslateScreen } from "@/components/version-mvp/TranslateScreen";
import { TRANSLATE_STATES } from "@/lib/mvp/versione";

// Versione 3b · Legge l’aiuto (mockup versione/09-Versione-3b2-Indizio)
export default function Page() {
  return <TranslateScreen initial={TRANSLATE_STATES.hint} />;
}
