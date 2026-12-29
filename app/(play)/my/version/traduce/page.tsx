import { TranslateScreen } from "@/components/version/TranslateScreen";
import { TRANSLATE_STATES } from "@/lib/mvp/versionFlow";

// Versione 3 · Traduce. In sviluppo ?stato=scaduto parte a pochi secondi dalla fine
export default async function VersionTranslatePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const { stato } = await searchParams;
  const over = process.env.NODE_ENV !== "production" && stato === "scaduto";
  return <TranslateScreen initialSeconds={over ? TRANSLATE_STATES.scaduto : TRANSLATE_STATES.inizio} />;
}
