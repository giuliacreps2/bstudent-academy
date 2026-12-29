import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/journal/Button";
import { CampScene } from "@/components/journal/CampScene";
import { DifficultyAndLines, VersionCard } from "@/components/version/VersionCard";
import { FLOW_ROUTES } from "@/lib/mvp/versionFlow";
import type { AlternativeVersion, RecommendedVersion } from "@/lib/mvp/version";

/* =====================================================================
   Scelta della versione (/my/version): una consigliata e tre alternative.
   - Telefono: la copertina va da bordo a bordo e fino in cima (annulla i margini di JournalShell),
     sfuma nel fondo e porta sopra titolo e mese: header e copertina stanno nella stessa cella.
     Lo spazio per il disegno è il padding sotto l'header: se il testo cresce («Aa») il disegno scende e non ci finisce sotto.
   - Da md: titolo sopra, copertina larga con gli angoli tondi.
   - Con almeno 960px di contenuto: due colonne, 2/3 e 1/3. Si misura il contenuto e non la finestra,
     perché la barra laterale aperta lo stringe.
   ===================================================================== */

export function VersionChoice({
  bar,
  month,
  recommended,
  alternatives,
}: {
  /** La barra in alto: sul telefono sta sopra la copertina */
  bar: ReactNode;
  /** Mese in minuscolo, es. «dicembre» */
  month: string;
  recommended: RecommendedVersion;
  alternatives: AlternativeVersion[];
}) {
  return (
    <div className="@container -mt-8 md:mt-0">
      <div className="grid grid-cols-[minmax(0,1fr)] @min-[960px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] @min-[960px]:grid-rows-[auto_auto_1fr] @min-[960px]:gap-x-10">
        <header className="relative z-10 col-start-1 row-start-1 pb-[min(92cqw,560px)] pt-4 md:pb-6 md:pt-0 @min-[960px]:col-span-2">
          <div className="mb-4 md:mb-6">{bar}</div>
          <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.01em] md:text-[44px] md:leading-[1.05]">
            Versione consigliata
          </h1>
          <p className="mt-1 text-[17px] font-semibold text-j-on-night-muted md:mt-2 md:text-[18px]">Programma di {month}</p>
        </header>

        {/* Decorativa: il titolo è scritto subito sotto. Il disegno è verticale: si sposta in su per inquadrare la porta */}
        <div
          aria-hidden="true"
          className="relative col-start-1 row-start-1 -mx-4 overflow-hidden md:row-start-2 md:mx-0 md:aspect-[2.35/1] md:self-start md:rounded-j-sheet"
        >
          <div className="absolute -left-[2%] bottom-0 aspect-[390/844] w-[104%] translate-y-[18%] md:bottom-auto md:left-0 md:top-0 md:w-full md:-translate-y-[55.5%]">
            <CampScene />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--j-night)_85%,transparent),transparent_38%,transparent_55%,var(--j-night)_97%)] md:hidden" />
        </div>

        <section
          aria-labelledby="versione-consigliata"
          className="relative col-start-1 row-start-2 -mt-4 md:row-start-3 md:mt-6 md:flex md:self-start md:items-center md:justify-between md:gap-12"
        >
          <div className="min-w-0">
            <h2 id="versione-consigliata" className="text-[38px] font-extrabold leading-[1.05] tracking-[-0.01em]">
              {recommended.title}
            </h2>
            <p className="mt-2 text-[17px] text-j-on-night-muted">
              {recommended.author}, {recommended.work}
            </p>
            <p className="mt-2 text-[17px] leading-normal">{recommended.hook}</p>
            <DifficultyAndLines version={recommended} className="mt-4 text-[17px]" />
          </div>
          {/* TODO (backend): il flusso è uno solo, con la versione di esempio; poi l'indirizzo porta l'id */}
          <Button href={FLOW_ROUTES.video} className="mt-5 w-full md:mt-0 md:w-auto md:shrink-0">
            Inizia
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2.75} />
          </Button>
        </section>

        <section
          aria-labelledby="altre-versioni"
          className="col-start-1 row-start-3 mt-12 md:row-start-4 @min-[960px]:col-start-2 @min-[960px]:row-span-2 @min-[960px]:row-start-2 @min-[960px]:mt-0"
        >
          <h2 id="altre-versioni" className="max-w-[250px] text-[22px] font-extrabold leading-tight">
            Altrimenti, quale storia ti ispira di più?
          </h2>
          <ul className="mt-4 flex flex-col gap-3">
            {alternatives.map((version) => (
              <li key={version.id}>
                <VersionCard version={version} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
