import { THIN_COVER, ThinCard } from "@/components/version/ThinCard";
import type { AlternativeVersion, VersionSummary } from "@/lib/mvp/version";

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

/** Una versione da aprire: copertina piccola, titolo, autore, difficoltà, righe e freccia. locked: si guarda soltanto */
export function VersionCard({ version, locked = false }: { version: AlternativeVersion; locked?: boolean }) {
  return (
    <ThinCard
      href={locked ? undefined : `/my/version/${version.id}`}
      title={version.title}
      text={version.author}
      // eslint-disable-next-line @next/next/no-img-element -- disegno SVG, niente da ottimizzare
      cover={<img src={version.cover} alt="" className={`${THIN_COVER} object-cover`} />}
    >
      <DifficultyAndLines version={version} className="mt-1 text-[15px]" />
    </ThinCard>
  );
}
