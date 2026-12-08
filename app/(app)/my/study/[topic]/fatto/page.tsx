import { STUDY_HREF, studyTopicHref } from "@/lib/study";
import { requireTopic } from "@/lib/study-server";
import { StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { TopicDone } from "@/components/study/TopicDone";

// Studia08 · Fine argomento
export default async function StudyDonePage(props: PageProps<"/my/study/[topic]/fatto">) {
  const { topic: slug } = await props.params;
  const topic = requireTopic(slug);

  return (
    <div className="flex w-full flex-col gap-8">
      <StudyBreadcrumb items={[{ label: "Studia", href: STUDY_HREF }, { label: topic.title, href: studyTopicHref(slug) }]} />
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">{topic.title}: fatto!</h1>
        <p className="text-lg text-on-scene-muted">Hai seguito tutta la strada. Ecco che cosa ti porti via.</p>
      </header>
      <TopicDone topic={topic} />
    </div>
  );
}
