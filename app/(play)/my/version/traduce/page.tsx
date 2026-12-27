import { TranslateScreen } from "@/components/version-mvp/TranslateScreen";
import { TRANSLATE_STATES } from "@/lib/mvp/versione";

// Versione 3 · Traduce (mockup versione/07-Versione-3-Traduce). ?recupero=1: i 4 minuti dopo «Tempo scaduto»
export default async function VersionTranslatePage({ searchParams }: { searchParams: Promise<{ recupero?: string }> }) {
  const { recupero } = await searchParams;
  return <TranslateScreen initial={TRANSLATE_STATES.translate} recovery={recupero === "1"} />;
}
