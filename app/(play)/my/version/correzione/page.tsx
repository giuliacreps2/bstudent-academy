import { CorrectionScreen } from "@/components/version/CorrectionScreen";

// Versione 5 · Correzione. Con ?aperti (tornando dal voto) gli errori sono già tutti aperti
export default async function VersionCorrectionPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <CorrectionScreen allOpen={(await searchParams).aperti !== undefined} />;
}
