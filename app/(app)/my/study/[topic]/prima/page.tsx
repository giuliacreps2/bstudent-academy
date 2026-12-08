import { STUDY_HREF, studyTopicHref } from "@/lib/study";
import { requireTopic } from "@/lib/study-server";
import { StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { BeforeStart } from "@/components/study/BeforeStart";

// Studia03 · Prima di cominciare
export default async function StudyBeforePage(props: PageProps<"/my/study/[topic]/prima">) {
  const { topic: slug } = await props.params;
  const topic = requireTopic(slug);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full flex-col gap-8">
      <StudyBreadcrumb
        items={[{ label: "Studia", href: STUDY_HREF }, { label: topic.title, href: studyTopicHref(slug) }, { label: "Prima di cominciare" }]}
      />
      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">Prima di cominciare</h1>
        <p className="text-lg text-on-scene-muted">Usiamo un solo riferimento: il tuo libro. Così ritrovi tutto nello stesso posto.</p>
      </header>
      <BeforeStart topic={topic} />
    </div>
  );
}
