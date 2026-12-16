import Link from "next/link";
import { notFound } from "next/navigation";
import { GROUP_LABEL, STUDY_HREF, getTopic, getTopicSummary, studyTopicHref } from "@/lib/study";
import { StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { TopicStartButton, TopicSteps } from "@/components/study/TopicSteps";
import { Note } from "@/components/journal/Note";
import { Sheet } from "@/components/journal/Sheet";
import { TopicCover } from "@/components/journal/TopicCover";
import type { StudyTopicLink } from "@/types/study";

// Per ora c'è solo il Latino
const SUBJECT = "Latino";

/** Nota tono su tono con gli argomenti come pastiglie (tavola 03) */
function LinksNote({ id, label, links }: { id: string; label: string; links: StudyTopicLink[] }) {
  return (
    <Note label={label} labelId={id}>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.slug} className="flex flex-col items-start gap-1">
            <Link
              href={studyTopicHref(link.slug)}
              className="inline-flex min-h-11 items-center rounded-j-pill bg-j-note-solid px-4 text-[16px] font-bold text-j-on-night hover:bg-j-note-solid-hover"
            >
              {link.title}
            </Link>
            {link.note && <p className="px-1 text-[15px] text-j-on-night-muted">{link.note}</p>}
          </li>
        ))}
      </ul>
    </Note>
  );
}

// Studia02 · pagina dell'argomento (kit Journal, tavola 03): una pagina di quaderno con la copertina grande
// col tape e le tappe sulle righe; sotto, «Serve sapere prima» e «Argomenti collegati».
// L'ordine delle tappe è fisso, deciso da Giulia, non calcolato.
export default async function StudyTopicPage(props: PageProps<"/my/study/[topic]">) {
  const { topic: slug } = await props.params;
  const summary = getTopicSummary(slug);
  if (!summary) notFound();
  const topic = getTopic(slug);

  return (
    <div className="flex w-full flex-col gap-6">
      <StudyBreadcrumb
        items={[{ label: "Studia", href: STUDY_HREF }, { label: SUBJECT, href: STUDY_HREF }, { label: GROUP_LABEL[summary.group] }]}
      />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
        <Sheet variant="lined" as="article" labelledBy="titolo-argomento" className="flex flex-col gap-6">
          <header className="flex flex-col gap-2">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-latin-ink">{SUBJECT}</p>
            <h1 id="titolo-argomento" className="text-[32px] font-extrabold leading-tight md:text-[40px]">
              {summary.title}
            </h1>
            {topic && <p className="text-[16px] leading-7 text-j-ink-muted">{topic.subtitle}</p>}
          </header>

          <TopicCover title={summary.title} size="lg" className="mx-auto w-full max-w-[560px]" />

          {topic ? (
            <>
              <TopicSteps slug={slug} />
              <TopicStartButton slug={slug} />
            </>
          ) : (
            // TODO (Giulia): testo per gli argomenti senza contenuti; i wireframe non lo mostrano
            <p className="text-base">Questo argomento è in arrivo: lo stiamo preparando.</p>
          )}
        </Sheet>

        {topic && (
          <aside aria-label="Argomenti collegati" className="flex flex-col gap-8 lg:gap-10">
            <LinksNote id="serve-prima" label="Serve sapere prima" links={topic.before} />
            <LinksNote id="dopo-collegati" label="Argomenti collegati" links={topic.after} />
          </aside>
        )}
      </div>
    </div>
  );
}
