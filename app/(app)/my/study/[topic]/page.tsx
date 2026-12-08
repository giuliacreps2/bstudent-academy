import Link from "next/link";
import { notFound } from "next/navigation";
import { GROUP_LABEL, STUDY_HREF, getTopic, getTopicSummary, studyTopicHref } from "@/lib/study";
import { BoxLabel, StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { TopicStartButton, TopicSteps } from "@/components/study/TopicSteps";
import type { StudyTopicLink } from "@/types/study";

function LinksCard({ id, label, links }: { id: string; label: string; links: StudyTopicLink[] }) {
  return (
    <section aria-labelledby={id} className="bs-paper flex flex-col gap-3 rounded-paper-lg p-6">
      <BoxLabel id={id}>{label}</BoxLabel>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.slug} className="flex flex-col gap-1">
            <Link href={studyTopicHref(link.slug)} className="text-lg font-bold text-accent underline underline-offset-4">
              {link.title}
            </Link>
            {link.note && <p className="text-base text-ink-muted">{link.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

// Studia02 · scheda argomento: i passi, che cosa serve sapere prima e a che cosa si collega dopo
// (un ordine fisso deciso da Giulia, non calcolato).
export default async function StudyTopicPage(props: PageProps<"/my/study/[topic]">) {
  const { topic: slug } = await props.params;
  const summary = getTopicSummary(slug);
  if (!summary) notFound();
  const topic = getTopic(slug);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full flex-col gap-8">
      <StudyBreadcrumb
        items={[{ label: "Studia", href: STUDY_HREF }, { label: "Latino", href: STUDY_HREF }, { label: GROUP_LABEL[summary.group] }]}
      />

      <header className="flex flex-col gap-3">
        <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">{summary.title}</h1>
        {topic && <p className="text-lg text-on-scene-muted">{topic.subtitle}</p>}
      </header>

      {topic ? (
        <>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <TopicSteps slug={slug} />
            </div>
            <aside aria-label="Argomenti collegati" className="flex flex-col gap-6">
              <LinksCard id="serve-prima" label="Serve sapere prima" links={topic.before} />
              <LinksCard id="dopo-collegati" label="Dopo, collegati" links={topic.after} />
            </aside>
          </div>
          <div className="mt-auto grid md:grid-cols-3 md:gap-8">
            <div className="md:col-start-3">
              <TopicStartButton slug={slug} />
            </div>
          </div>
        </>
      ) : (
        // TODO (Giulia): testo per gli argomenti senza contenuti; i wireframe non lo mostrano
        <p className="bs-paper text-base">Questo argomento è in arrivo: lo stiamo preparando.</p>
      )}
    </div>
  );
}
