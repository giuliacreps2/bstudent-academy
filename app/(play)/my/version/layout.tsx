import type { ReactNode } from "react";
import { VersionWork } from "@/components/version/VersionWork";

// Il flusso della versione: da Traduce a Rilegge e ritorno testo, segni e tempo restano
export default function VersionFlowLayout({ children }: { children: ReactNode }) {
  return <VersionWork>{children}</VersionWork>;
}
