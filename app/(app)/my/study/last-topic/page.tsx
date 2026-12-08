import { BsLinkButton } from "@/components/bs/BsButton";
import { RECALL_POINTS, STUDY_HREF, searchTopics, studyTopicHref } from "@/lib/study";
import { BoxLabel, StudyBreadcrumb } from "@/components/study/StudyBreadcrumb";
import { LastTopicPicker } from "@/components/study/LastTopicPicker";

// Torna02 · «Che cosa ha ripetuto di più la prof?». Si arriva dalla domanda della Home
// («Qual è l'ultimo argomento che avete fatto in classe?») con ?argomento=.
export default async function LastTopicPage(props: PageProps<"/my/study/last-topic">) {
  const { argomento } = await props.searchParams;
  const written = typeof argomento === "string" ? argomento.trim() : "";
  const topic = written ? (searchTopics(written)[0] ?? null) : null;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] w-full flex-col gap-8">
      <StudyBreadcrumb items={[{ label: "Home", href: "/my/dashboard" }, { label: topic?.title ?? (written || "Ultimo argomento") }]} />

      {topic ? (
        <>
          <header className="flex flex-col gap-3">
            <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">Che cosa ha ripetuto di più la prof?</h1>
            <p className="text-lg text-on-scene-muted">Quello su cui ha insistito di solito finisce nel compito. Scegli tutto quello che ricordi.</p>
          </header>

          <div className="grid flex-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <LastTopicPicker slug={topic.slug} points={RECALL_POINTS[topic.slug] ?? []} />
            </div>
            <aside
              aria-labelledby="non-ricordi"
              className="flex min-h-[420px] flex-col gap-4 rounded-paper-lg border-2 border-dashed border-on-scene/40 p-6"
            >
              <BoxLabel id="non-ricordi" onScene>
                Non ricordi niente?
              </BoxLabel>
              <p className="text-lg leading-8 text-on-scene">
                Nessun problema: succede quando la spiegazione è stata veloce. Lo studiamo da zero, a pezzi, partendo dal tuo libro.
              </p>
              <div className="mt-auto">
                <BsLinkButton href={studyTopicHref(topic.slug)} variant="secondary" className="h-14 border-on-scene px-6 text-base text-on-scene hover:bg-paper/10">
                  Studialo da zero
                </BsLinkButton>
              </div>
            </aside>
          </div>
        </>
      ) : (
        // TODO (Giulia): testo da confermare (README §5)
        <div className="flex flex-col gap-4">
          <h1 className="font-display text-[32px] font-extrabold leading-[40px] text-on-scene">Non c’è ancora</h1>
          <p className="text-lg text-on-scene-muted">Scrivici quale ti serve. Intanto puoi cercarlo fra gli argomenti di Studia.</p>
          <BsLinkButton href={STUDY_HREF} className="self-start">
            Vai a Studia
          </BsLinkButton>
        </div>
      )}
    </div>
  );
}
