import { notFound } from "next/navigation";
import { STUDY_HREF, getTopic, getTopicSummary, studyTopicHref } from "@/lib/study";
import { StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { PieceStepper } from "@/components/study/PieceStepper";
import { StudyExercises } from "@/components/study/StudyExercises";

// Studia05 · Esercizi (dopo i pezzi 1–3). Ci arriva anche Torna02 con ?punti= e ?altro=
// (TODO: esercizi filtrati sui punti scelti quando ci sono).
export default async function StudyExercisesPage(props: PageProps<"/my/study/[topic]/esercizi">) {
  const { topic: slug } = await props.params;
  const summary = getTopicSummary(slug);
  if (!summary) notFound();
  const topic = getTopic(slug);

  return (
    <div className="flex w-full flex-col gap-8">
      <StudyBreadcrumb items={[{ label: "Studia", href: STUDY_HREF }, { label: summary.title, href: studyTopicHref(slug) }]} tail="Esercizi" />
      {topic ? (
        <>
          <PieceStepper current={3} />
          <StudyExercises topic={topic} />
        </>
      ) : (
        // TODO (Giulia): testo per gli argomenti senza contenuti; i wireframe non lo mostrano
        <p className="bs-paper text-base">Gli esercizi su questo argomento sono in arrivo: li stiamo preparando.</p>
      )}
    </div>
  );
}
