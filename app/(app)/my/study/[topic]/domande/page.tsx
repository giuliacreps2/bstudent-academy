import { STUDY_HREF, studyTopicHref } from "@/lib/study";
import { requireTopic } from "@/lib/study-server";
import { StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { ChainQuestions } from "@/components/study/ChainQuestions";

// Studia07 · Domande a catena
export default async function StudyChainPage(props: PageProps<"/my/study/[topic]/domande">) {
  const { topic: slug } = await props.params;
  const topic = requireTopic(slug);

  return (
    <div className="flex w-full flex-col gap-8">
      <StudyBreadcrumb items={[{ label: "Studia", href: STUDY_HREF }, { label: topic.title, href: studyTopicHref(slug) }]} tail="Domande a catena" />
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">Domande a catena</h1>
        <p className="text-lg text-on-scene-muted">Come in interrogazione: una frase della versione, una domanda tira l’altra.</p>
      </header>
      <ChainQuestions topic={topic} />
    </div>
  );
}
