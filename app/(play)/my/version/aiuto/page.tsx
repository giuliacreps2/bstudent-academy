import { TranslateScreen } from "@/components/version-mvp/TranslateScreen";
import { TRANSLATE_STATES } from "@/lib/mvp/versione";

// Versione 3b · Sceglie un aiuto (da computer: 19-Versione-Computer) (mockup versione/08-Versione-3b-Aiuto)
export default function Page() {
  return <TranslateScreen initial={TRANSLATE_STATES.help} />;
}
