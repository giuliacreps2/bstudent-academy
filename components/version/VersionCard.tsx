import { CampScene } from "@/components/journal/CampScene";
import { THIN_COVER, ThinCard } from "@/components/version/ThinCard";
import type { VersionSummary } from "@/lib/mvp/version";

/** Tre pallini, pieni da 1 a 3 */
export function Difficulty({ value }: { value: VersionSummary["difficulty"] }) {
  return (
    <span role="img" aria-label={`Difficoltà ${value} su 3`} className="flex gap-[5px]">
      {[1, 2, 3].map((n) => (
        <span key={n} className={`size-3 rounded-full border-2 border-j-on-night ${n <= value ? "bg-j-on-night" : ""}`} />
      ))}
    </span>
  );
}

/** I pallini e le righe */
export function DifficultyAndLines({ version, className = "" }: { version: VersionSummary; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3.5 font-bold ${className}`}>
      <Difficulty value={version.difficulty} />
      <span className="whitespace-nowrap">{version.lines} righe</span>
    </p>
  );
}

/** La copertina, decorativa: il titolo è scritto accanto. Senza immagine c'è il disegno CampScene */
export function VersionCover({
  cover,
  position,
  className,
}: {
  cover?: string;
  /** Cosa inquadrare quando si taglia; di solito il centro */ position?: string;
  className: string;
}) {
  // eslint-disable-next-line @next/next/no-img-element -- disegno SVG, niente da ottimizzare
  if (cover) return <img src={cover} alt="" className={`${className} object-cover`} style={{ objectPosition: position }} />;
  return (
    <div aria-hidden="true" className={`relative overflow-hidden ${className}`}>
      {/* Il disegno è verticale: si sposta in su per inquadrare la porta */}
      <div className="absolute left-0 top-0 aspect-[390/844] w-full -translate-y-[51%]">
        <CampScene />
      </div>
    </div>
  );
}

/** Una versione chiusa: copertina piccola, titolo, autore, difficoltà e righe. Senza onOpen si guarda soltanto */
export function VersionCard({ version, onOpen }: { version: VersionSummary & { cover?: string }; onOpen?: () => void }) {
  return (
    <ThinCard onClick={onOpen} title={version.title} text={version.author} cover={<VersionCover cover={version.cover} className={THIN_COVER} />}>
      <DifficultyAndLines version={version} className="mt-1 text-[15px]" />
    </ThinCard>
  );
}
