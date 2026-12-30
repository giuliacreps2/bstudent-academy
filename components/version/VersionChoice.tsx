"use client";

import { ArrowRight, Lock } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Label } from "@/components/flow/Flow";
import { Button } from "@/components/journal/Button";
import {
  SubjectSwitch,
  type SubjectId,
} from "@/components/journal/SubjectSwitch";
import { LOCKED_CLASS } from "@/components/navigation/navItems";
import {
  DifficultyAndLines,
  VersionCard,
  VersionCover,
} from "@/components/version/VersionCard";
import { FLOW_ROUTES } from "@/lib/mvp/versionFlow";
import type {
  VersionDetails,
  VersionSubject,
  VersionSummary,
} from "@/lib/mvp/version";

/* =====================================================================
   Scelta della versione (/my/version): la materia, una versione consigliata e altre tre.
   Una versione alla volta è aperta, con i dettagli: all'inizio la consigliata. Toccandone un'altra si apre lei al suo posto e quella di prima
   si schiaccia come le altre (Giulia, 30/12/2026), così non serve una pagina di dettaglio.
   Cambiando materia cambiano le versioni. Con la materia chiusa si guarda soltanto: «Arriva presto» al posto di «Inizia».
   La struttura è la stessa ovunque, sul telefono in verticale. Con almeno 960px di contenuto: materie a sinistra (1/3),
   versioni a destra (2/3). Si misura il contenuto e non la finestra, perché la barra laterale aperta lo stringe.
   ===================================================================== */

/** La versione aperta: copertina, testo e bottone in una card sola, che si tocca tutta e si schiarisce come le altre */
function OpenCard({
  version,
  href,
  as: Title,
}: {
  version: VersionSummary &
    VersionDetails & {
      cover?: string;
      coverPosition?: string;
    };
  /** Senza: materia chiusa, «Arriva presto» */
  href?: string;
  as: "h2" | "h3";
}) {
  return (
    <article
      className={`relative rounded-j-sheet bg-j-note-solid p-2.5 transition-[background-color,opacity,transform] duration-200 motion-safe:starting:-translate-y-3 motion-safe:starting:opacity-0 motion-reduce:transition-none ${
        href ? "hover:bg-j-note-solid-hover" : ""
      }`}
    >
      <VersionCover
        cover={version.cover}
        position={version.coverPosition}
        className="aspect-[2/1] w-full rounded-j-note md:aspect-[3/1]"
      />
      <div className="flex flex-col gap-5 px-2.5 pb-2.5 pt-4 md:flex-row md:items-center md:justify-between md:gap-10 md:px-3.5 md:pb-3.5 md:pt-5">
        <div className="min-w-0">
          <Title
            tabIndex={-1}
            className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.01em] outline-none md:text-[38px] md:leading-[1.05]"
          >
            {version.title}
          </Title>
          <p className="mt-1.5 text-[17px] text-j-on-night-muted">
            {version.author}, {version.work}
          </p>
          <p className="mt-1.5 text-[17px] leading-normal">{version.hook}</p>
          <DifficultyAndLines version={version} className="mt-3 text-[17px]" />
          {version.grammar.length > 0 && (
            <div className="mt-4">
              <Label>Grammatica</Label>
              <ul className="mt-1 flex flex-wrap text-[17px] font-bold leading-normal">
                {version.grammar.map((topic, i) => (
                  <li key={topic}>
                    {topic}
                    {i < version.grammar.length - 1 && (
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {!href ? (
          <p className="flex min-h-12 shrink-0 items-center gap-2 text-[17px] font-bold text-j-on-night-muted max-md:justify-center">
            <Lock aria-hidden="true" size={18} strokeWidth={2.5} /> Arriva
            presto
          </p>
        ) : (
          // after: allarga il tocco a tutta la card
          <Button
            href={href}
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

/** Aprendola, la card resta fra la barra in alto e quella in basso */
const CARD = "scroll-mt-[96px] scroll-mb-[112px] md:scroll-mb-8";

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
  /** La versione aperta */
  const [openId, setOpenId] = useState(recommended.id);
  const cards = useRef<Record<string, HTMLElement | null>>({});

  function change(subject: SubjectId) {
    setSelected(subject);
    setOpenId(
      (subjects.find((s) => s.id === subject) ?? subjects[0]).recommended.id,
    );
  }
  function open(id: string) {
    flushSync(() => setOpenId(id));
    // Quella sopra si è schiacciata: la card toccata resta in vista e il focus passa al suo titolo
    const card = cards.current[id];
    card
      ?.querySelector<HTMLElement>("[tabindex='-1']")
      ?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: "nearest" });
  }

  return (
    // Il padding lascia il posto alla barra in alto (TopBar), come in Home
    <div className="@container pt-[56px] md:pt-[72px]">
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-10 gap-y-8 @min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <SubjectSwitch subjects={subjects} value={selected} onChange={change} />
        <div>
          {/* text-box: la cima delle lettere sta sul bordo alto di «Latino» */}
          <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.01em] [text-box:trim-start_cap_alphabetic] md:text-[44px] md:leading-[1.05]">
            Versione consigliata
          </h1>
          <p className="mt-1 text-[17px] font-semibold text-j-on-night-muted md:mt-2 md:text-[18px]">
            Programma di {month}
          </p>
          <div
            ref={(el) => {
              cards.current[recommended.id] = el;
            }}
            className={`mt-4 md:mt-5 ${CARD}`}
          >
            {openId === recommended.id ? (
              <OpenCard
                key={recommended.id}
                as="h2"
                version={recommended}
                href={locked ? undefined : FLOW_ROUTES.rule}
              />
            ) : (
              <VersionCard
                version={recommended}
                onOpen={() => open(recommended.id)}
              />
            )}
          </div>
          <section aria-labelledby="altre-versioni" className="mt-10">
            <h2
              id="altre-versioni"
              className="text-balance text-[22px] font-extrabold leading-tight"
            >
              Altrimenti, quale storia ti ispira di più?
            </h2>
            <ul className="mt-4 flex flex-col gap-3">
              {alternatives.map((version) => {
                const { work, hook, grammar } = version;
                const details = work && hook && grammar;
                return (
                  <li
                    key={version.id}
                    ref={(el) => {
                      cards.current[version.id] = el;
                    }}
                    className={CARD}
                  >
                    {details && openId === version.id ? (
                      // TODO (backend): il flusso c'è solo per la consigliata; le altre portano al segnaposto
                      <OpenCard
                        as="h3"
                        version={{ ...version, work, hook, grammar }}
                        href={`/my/version/${version.id}`}
                      />
                    ) : (
                      <VersionCard
                        version={version}
                        onOpen={
                          details && !locked
                            ? () => open(version.id)
                            : undefined
                        }
                      />
                    )}
                  </li>
                );
              })}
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
