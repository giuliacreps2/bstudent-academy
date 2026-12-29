"use client";

import { ArrowRight, Lock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/journal/Button";
import { CampScene } from "@/components/journal/CampScene";
import {
  SubjectSwitch,
  type SubjectId,
} from "@/components/journal/SubjectSwitch";
import { LOCKED_CLASS } from "@/components/navigation/navItems";
import {
  DifficultyAndLines,
  VersionCard,
} from "@/components/version/VersionCard";
import { FLOW_ROUTES } from "@/lib/mvp/versionFlow";
import type { RecommendedVersion, VersionSubject } from "@/lib/mvp/version";

/* =====================================================================
   Scelta della versione (/my/version): la materia, una versione consigliata e altre tre.
   Cambiando materia cambiano le versioni. Con la materia chiusa si guarda soltanto: «Arriva presto» al posto di «Inizia».
   La struttura è la stessa ovunque, sul telefono in verticale. Con almeno 960px di contenuto: materie a sinistra (1/3),
   versioni a destra (2/3). Si misura il contenuto e non la finestra, perché la barra laterale aperta lo stringe.
   ===================================================================== */

/** La consigliata: copertina, testo e bottone in una card sola, che si tocca tutta e si schiarisce come le altre */
function RecommendedCard({
  version,
  locked,
}: {
  version: RecommendedVersion;
  locked: boolean;
}) {
  return (
    <article
      className={`relative rounded-j-sheet bg-j-note-solid p-2.5 transition-colors motion-reduce:transition-none ${
        locked ? "" : "hover:bg-j-note-solid-hover"
      }`}
    >
      {/* Decorativa: il titolo è scritto subito sotto */}
      <div
        aria-hidden="true"
        className="relative aspect-[2/1] overflow-hidden rounded-j-note md:aspect-[3/1]"
      >
        {version.cover ? (
          // eslint-disable-next-line @next/next/no-img-element -- disegno SVG, niente da ottimizzare
          <img src={version.cover} alt="" className="size-full object-cover" />
        ) : (
          // Il disegno è verticale: si sposta in su per inquadrare la porta
          <div className="absolute left-0 top-0 aspect-[390/844] w-full -translate-y-[51%]">
            <CampScene />
          </div>
        )}
      </div>
      <div className="flex flex-col gap-5 px-2.5 pb-2.5 pt-4 md:flex-row md:items-center md:justify-between md:gap-10 md:px-3.5 md:pb-3.5 md:pt-5">
        <div className="min-w-0">
          <h2 className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.01em] md:text-[38px] md:leading-[1.05]">
            {version.title}
          </h2>
          <p className="mt-1.5 text-[17px] text-j-on-night-muted">
            {version.author}, {version.work}
          </p>
          <p className="mt-1.5 text-[17px] leading-normal">{version.hook}</p>
          <DifficultyAndLines version={version} className="mt-3 text-[17px]" />
        </div>
        {locked ? (
          <p className="flex min-h-12 shrink-0 items-center gap-2 text-[17px] font-bold text-j-on-night-muted max-md:justify-center">
            <Lock aria-hidden="true" size={18} strokeWidth={2.5} /> Arriva
            presto
          </p>
        ) : (
          // after: allarga il tocco a tutta la card. TODO (backend): il flusso è uno solo, poi l'indirizzo porta l'id
          <Button
            href={FLOW_ROUTES.video}
            className="w-full after:absolute after:inset-0 after:rounded-j-sheet after:content-[''] md:w-auto md:shrink-0"
          >
            Inizia
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2.75} />
          </Button>
        )}
      </div>
    </article>
  );
}

export function VersionChoice({
  month,
  subjects,
}: {
  /** Mese in minuscolo, es. «dicembre» */
  month: string;
  subjects: VersionSubject[];
}) {
  const [selected, setSelected] = useState<SubjectId>("latino");
  const { recommended, alternatives, locked } =
    subjects.find((s) => s.id === selected) ?? subjects[0];

  return (
    // Il padding lascia il posto alla barra in alto (TopBar), come in Home
    <div className="@container pt-[56px] md:pt-[72px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-8 @min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <SubjectSwitch
          subjects={subjects}
          value={selected}
          onChange={setSelected}
        />
        <div>
          {/* text-box: la cima delle lettere sta sul bordo alto di «Latino» */}
          <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.01em] [text-box:trim-start_cap_alphabetic] md:text-[44px] md:leading-[1.05]">
            Versione consigliata
          </h1>
          <p className="mt-1 text-[17px] font-semibold text-j-on-night-muted md:mt-2 md:text-[18px]">
            Programma di {month}
          </p>
          <div className="mt-4 md:mt-5">
            <RecommendedCard version={recommended} locked={locked} />
          </div>
          <section aria-labelledby="altre-versioni" className="mt-10">
            <h2
              id="altre-versioni"
              className="text-balance text-[22px] font-extrabold leading-tight"
            >
              Altrimenti, quale storia ti ispira di più?
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {alternatives.map((version) => (
                <li key={version.id}>
                  <VersionCard version={version} locked={locked} />
                </li>
              ))}
            </ul>
            {/* TODO (backend): la pagina con tutte le versioni non c'è ancora */}
            <p
              className={`mt-3 flex min-h-12 w-fit items-center gap-2 text-[16px] font-semibold ${LOCKED_CLASS}`}
            >
              <span className="underline underline-offset-4">Vedi altro</span>
              <Lock aria-hidden="true" size={16} strokeWidth={2.5} />
              <span className="sr-only">arriva presto</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
