import { notFound } from "next/navigation";
import { PlayIcon } from "@heroicons/react/24/solid";
import { STUDY_HREF, studyExercisesHref, studyPieceHref, studyTopicHref, studyVersionHref } from "@/lib/study";
import { requireTopic } from "@/lib/study-server";
import { BoxLabel, StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { PieceStepper } from "@/components/study/PieceStepper";
import { RidilloCard } from "@/components/study/RidilloCard";
import { BookPageNote, PieceTrack } from "@/components/study/PieceTrack";
import { LATIN_CLASS, RichText } from "@/components/study/RichText";
import type { LatinExample, StudyPiece, StudyStepKey, StudyVideo } from "@/types/study";

/** Video di Giulia (16:9). TODO: lettore vero quando c'è l'indirizzo; per ora il riquadro con il play */
function PieceVideo({ video }: { video: StudyVideo }) {
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-paper border-2 border-dashed border-on-scene/40 bg-paper/10">
      <span className="flex size-16 items-center justify-center rounded-full border-2 border-on-scene text-on-scene">
        <PlayIcon aria-hidden="true" className="ml-1 size-7" />
      </span>
      <span className="text-base text-on-scene-muted">{video.label}</span>
    </div>
  );
}

/** Frase latina (serif, parte da notare sottolineata) con la traduzione, sul foglio chiaro */
function ExampleCard({ example }: { example: LatinExample }) {
  return (
    <div className="bs-sheet flex flex-col gap-2">
      <p className={`${LATIN_CLASS} text-[26px] leading-9`} lang="la">
        <RichText text={example.latin} />
      </p>
      <p className="text-lg text-sheet-muted">{example.italian}</p>
    </div>
  );
}

/** Pezzi 1–3 (Studia04): video + «Se preferisci leggere», esempio, vita reale, libro */
function ExplainPiece({ slug, piece }: { slug: string; piece: StudyPiece }) {
  const text = piece.text && (
    <p className="text-lg leading-8 text-on-scene">
      <RichText text={piece.text} />
    </p>
  );
  return (
    <div className="flex flex-col gap-8">
      {piece.video ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <PieceVideo video={piece.video} />
          <div className="flex flex-col gap-3">
            <BoxLabel onScene>Se preferisci leggere</BoxLabel>
            {text}
          </div>
        </div>
      ) : (
        text
      )}
      {piece.example && <ExampleCard example={piece.example} />}
      {piece.realLife && (
        <p className="text-lg leading-8 text-on-scene-muted">
          <RichText text={piece.realLife} />
        </p>
      )}
      <BookPageNote slug={slug} />
    </div>
  );
}

/** Pezzo 4 · Particolarità (Studia06): un caso per card */
function SpecialCasesPiece({ piece }: { piece: StudyPiece }) {
  return (
    <ul className="flex flex-col gap-5">
      {piece.cases?.map((c) => (
        <li key={c.title} className="bs-sheet flex flex-col gap-3">
          <h2 className="text-lg font-bold">{c.title}</h2>
          <p className="text-base text-sheet-muted">{c.text}</p>
          <p className={`${LATIN_CLASS} text-[24px] leading-8`} lang="la">
            <RichText text={c.example.latin} />
          </p>
          <p className="text-base text-sheet-muted">{c.example.italian}</p>
        </li>
      ))}
    </ul>
  );
}

// Studia04 (pezzi 1–3) e Studia06 (pezzo 4 · Particolarità)
export default async function StudyPiecePage(props: PageProps<"/my/study/[topic]/pezzo/[n]">) {
  const { topic: slug, n } = await props.params;
  // Dagli esercizi («Rileggi il pezzo n»): il bottone in fondo riporta agli esercizi
  const fromExercises = (await props.searchParams).ritorno === "esercizi";
  const topic = requireTopic(slug);
  const piece = topic.pieces.find((p) => String(p.n) === n);
  if (!piece) notFound();

  const nextHref = fromExercises
    ? studyExercisesHref(slug)
    : piece.n === 3 ? studyExercisesHref(slug) : piece.n === 4 ? studyVersionHref(slug) : studyPieceHref(slug, piece.n + 1);
  // Nello stepper gli Esercizi stanno fra il pezzo 3 e il 4
  const stepperIndex = piece.n === 4 ? 4 : piece.n - 1;
  const tail = `Pezzo ${piece.n} di ${topic.pieces.length}`;

  return (
    <div className="flex w-full flex-col gap-8">
      <PieceTrack slug={slug} href={studyPieceHref(slug, piece.n)} label={tail} />
      <StudyBreadcrumb items={[{ label: "Studia", href: STUDY_HREF }, { label: topic.title, href: studyTopicHref(slug) }]} tail={tail} />
      <PieceStepper current={stepperIndex} />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
          <header className="flex flex-col gap-3">
            <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">{piece.title}</h1>
            {piece.subtitle && <p className="text-lg text-on-scene-muted">{piece.subtitle}</p>}
          </header>
          {piece.cases ? <SpecialCasesPiece piece={piece} /> : <ExplainPiece slug={slug} piece={piece} />}
        </div>

        <RidilloCard
          slug={slug}
          piece={piece.n}
          step={`pezzo-${piece.n}` as StudyStepKey}
          ridillo={piece.ridillo}
          nextLabel={fromExercises ? "Torna agli esercizi" : piece.nextLabel}
          nextHref={nextHref}
        />
      </div>
    </div>
  );
}
