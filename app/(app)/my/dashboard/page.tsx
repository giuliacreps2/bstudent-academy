import { requireUser } from "@/lib/api-server";
import { getBackpackNotebook, getHomeData, parseHomePreview } from "@/lib/home-server";
import { EmailReminder } from "@/components/home/EmailReminder";
import {
  JDiary,
  JGymCard,
  JHeader,
  JLessons,
  JNote,
  JPostit,
  JSectionTitle,
  JStudyCard,
} from "@/components/journal/JournalHome";
import { JWeek } from "@/components/journal/JournalWeek";
import { JBackpack } from "@/components/journal/JournalBackpack";

// Home dello studente, kit «Journal» (tavola 06 approvata: docs/kit-journal/tavole/06-home-completa.png).
// Stessi dati della Home «Notte» (lib/home-server, in parte finti). In sviluppo ?stato=primo|torna mostra lo stato voluto.
// Telefono e tablet verticale: una colonna (post-it, nota, quaderno, diario, lezioni).
// Da 1024px: a sinistra post-it e quaderno, a destra nota e diario; sotto le lezioni.
// Lo zaino (tavola 08) sta subito dopo la nota. Nota, zaino e diario compaiono in due punti: uno solo è visibile per volta (lg:hidden / hidden lg:flex).

export default async function HomePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const user = await requireUser();
  const { stato } = await searchParams;
  const [data, notebook] = await Promise.all([getHomeData(user, parseHomePreview(stato)), getBackpackNotebook()]);
  const first = data.state === "first";

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8">
      <div className="flex flex-col gap-5">
        <JHeader firstName={data.firstName} returning={!first} rhythm={data.rhythm} />
        <JWeek days={data.week} />
      </div>

      {!data.emailVerified && <EmailReminder />}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-8">
          {data.review && <JPostit review={data.review} />}

          <div className="flex flex-col gap-5 lg:hidden">
            <JNote note={data.note} />
            <JBackpack firstName={data.firstName} notebook={notebook} />
          </div>

          <section aria-labelledby="quaderno" className="flex flex-col gap-4">
            <JSectionTitle id="quaderno" link={{ href: "/my/study", label: "Vedi tutto" }}>
              {first ? "Da dove partiamo?" : "Il tuo quaderno di oggi"}
            </JSectionTitle>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <JStudyCard resume={data.studyResume} />
              <JGymCard exercise={data.dailyExercise} />
            </div>
          </section>

          <div className="lg:hidden">
            <JDiary id="diario-colonna" firstName={data.firstName} skills={data.skills} />
          </div>
        </div>

        <aside aria-label="La tua nota e il tuo diario" className="hidden min-w-0 flex-col gap-5 lg:flex lg:pt-3">
          <JNote note={data.note} />
          <JBackpack firstName={data.firstName} notebook={notebook} />
          <JDiary id="diario-lato" firstName={data.firstName} skills={data.skills} />
        </aside>
      </div>

      <JLessons lessons={data.videoLessons} title={first ? "Lezioni brevi per cominciare" : "Riguarda le lezioni"} />
    </div>
  );
}
