import { STUDY_HREF, studyTopicHref } from "@/lib/study";
import { requireTopic } from "@/lib/study-server";
import { StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { StudyVersionSession } from "@/components/study/StudyVersionSession";

// Versione di Studia (wireframe Ripasso04 + Ripasso05)
export default async function StudyVersionPage(props: PageProps<"/my/study/[topic]/versione">) {
  const { topic: slug } = await props.params;
  const topic = requireTopic(slug);

  return (
    <div className="flex w-full flex-col gap-8">
      <StudyBreadcrumb items={[{ label: "Studia", href: STUDY_HREF }, { label: topic.title, href: studyTopicHref(slug) }]} tail="Versione" />
      <StudyVersionSession topic={topic} />
    </div>
  );
}
