"use client";

import { useStudyProgress, useTrackVisit } from "@/lib/study-progress";

/** Ricorda il pezzo aperto (per «Riprendi») */
export function PieceTrack({ slug, href, label }: { slug: string; href: string; label: string }) {
  useTrackVisit(slug, href, label);
  return null;
}

/** «Sul tuo libro: la pagina che hai segnato prima», con il numero se c'è */
export function BookPageNote({ slug }: { slug: string }) {
  const [progress] = useStudyProgress(slug);
  const page = progress?.bookPage.trim();
  return (
    <p className="text-base text-j-on-night-muted">
      Sul tuo libro: {page ? `pag. ${page}, ` : ""}la pagina che hai segnato prima
    </p>
  );
}
