"use client";

import { useRouter } from "next/navigation";
import { markStepDone, useStudyProgress, useTrackVisit } from "@/lib/study-progress";
import { studyPieceHref, studyPrimaHref } from "@/lib/study";
import { BoxLabel } from "@/components/study/StudyBreadcrumb";
import { RichText } from "@/components/study/RichText";
import type { StudyTopic } from "@/types/study";

/** Lo so / Non lo so */
function Choice({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-full border-2 px-5 text-base font-semibold ${
        selected ? "border-accent bg-paper-sunk text-accent" : "border-control text-ink hover:bg-paper-sunk"
      }`}
    >
      {children}
    </button>
  );
}

/**
 * Studia03 · Prima di cominciare: 1 la pagina del libro (si salva e torna nei pezzi),
 * 2 le parole difficili (con «Non lo so» si apre una definizione breve).
 */
export function BeforeStart({ topic }: { topic: StudyTopic }) {
  const router = useRouter();
  const [progress, save] = useStudyProgress(topic.slug);
  useTrackVisit(topic.slug, studyPrimaHref(topic.slug), "Prima di cominciare");

  const start = () => {
    markStepDone(topic.slug, "prima");
    router.push(studyPieceHref(topic.slug, 1));
  };

  return (
    <div className="flex flex-1 flex-col gap-10">
      <div className="grid gap-10 md:grid-cols-2">
        <section aria-labelledby="trovalo" className="flex flex-col gap-5">
          <BoxLabel id="trovalo" onScene>
            1 · Trovalo nel libro
          </BoxLabel>
          <p className="text-lg leading-8 text-on-scene">
            <RichText text={topic.bookHint} />
          </p>
          <div className="flex flex-col gap-2">
            <label htmlFor="pagina-libro" className="font-bold text-on-scene">
              A che pagina è?
            </label>
            <input
              id="pagina-libro"
              inputMode="numeric"
              placeholder="pag."
              value={progress?.bookPage ?? ""}
              onChange={(e) => save((p) => ({ ...p, bookPage: e.target.value.slice(0, 10), noBook: false }))}
              className="h-14 w-full max-w-[240px] rounded-control border-2 border-control bg-paper px-5 text-lg text-ink placeholder:text-ink-muted"
            />
          </div>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => save((p) => ({ ...p, noBook: true }))}
              className="self-start text-base font-bold text-on-scene underline underline-offset-4"
            >
              Non ho il libro con me
            </button>
            {progress?.noBook && (
              // TODO (Giulia): testo non presente nel wireframe
              <p role="status" className="text-base text-on-scene-muted">
                Va bene: segui il testo qui. La pagina la segni quando hai il libro.
              </p>
            )}
          </div>
        </section>

        <section aria-labelledby="parole" className="flex flex-col gap-4">
          <BoxLabel id="parole" onScene>
            2 · Le parole difficili
          </BoxLabel>
          <p className="text-base text-on-scene-muted">Sii sincero: quelle che non sai te le spieghiamo prima.</p>
          <ul className="flex flex-col gap-3">
            {topic.hardWords.map((word) => {
              const known = progress?.words[word.term];
              const set = (value: boolean) => save((p) => ({ ...p, words: { ...p.words, [word.term]: value } }));
              return (
                <li
                  key={word.term}
                  className={`bs-paper flex flex-col gap-3 border-2 ${known === false ? "border-accent" : "border-transparent"}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-lg font-bold">{word.term}</p>
                    <div role="group" aria-label={`Conosci «${word.term}»?`} className="flex gap-3">
                      <Choice selected={known === true} onClick={() => set(true)}>
                        Lo so
                      </Choice>
                      <Choice selected={known === false} onClick={() => set(false)}>
                        Non lo so
                      </Choice>
                    </div>
                  </div>
                  {known === false && (
                    <p className="rounded-row bg-paper-sunk px-4 py-3 text-base leading-7">
                      <RichText text={word.definition} />
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="mt-auto flex justify-end">
        <button type="button" onClick={start} className="bs-btn-primary">
          Inizia il pezzo 1
        </button>
      </div>
    </div>
  );
}
