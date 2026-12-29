import { notFound } from "next/navigation";
import { ComingSoon } from "@/components/journal/ComingSoon";
import { findVersion } from "@/lib/mvp/version";

// Svolgimento della versione: segnaposto
export default async function VersionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const version = findVersion(id);
  if (!version) notFound();
  return <ComingSoon emoji="✍️" title={version.title} text="Qui traduci una versione con il timer. Ci stiamo lavorando." />;
}
