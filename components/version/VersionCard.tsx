import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

/** Una versione da aprire: copertina piccola, titolo, autore, difficoltà, righe e freccia. Si tocca tutta */
export function VersionCard({ version }: { version: AlternativeVersion }) {
  return (
    <Link
      href={`/my/version/${version.id}`}
      className="flex items-center gap-3.5 rounded-j-note bg-j-note-solid p-2.5 pr-4 transition-colors hover:bg-j-note-solid-hover motion-reduce:transition-none"
    >
      {/* flex-wrap: col testo grande («Aa»), se le parole non ci stanno accanto vanno sotto la copertina */}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3.5 gap-y-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- disegno SVG, niente da ottimizzare */}
        <img src={version.cover} alt="" className="size-[92px] shrink-0 rounded-j-control object-cover @min-[960px]:size-[104px]" />
        <div className="flex-[1_1_110px]">
          <h3 className="text-[17px] font-extrabold leading-snug">{version.title}</h3>
          <p className="text-[15px] leading-normal text-j-on-night-muted">{version.author}</p>
          <DifficultyAndLines version={version} className="mt-1 text-[15px]" />
        </div>
      </div>
      <ArrowRight aria-hidden="true" size={20} strokeWidth={2.75} className="shrink-0" />
    </Link>
  );
}
