import { requireUser } from "@/lib/api-server";
import { getHomeData, parseHomePreview } from "@/lib/home-server";
import { EmailReminder } from "@/components/home/EmailReminder";
import {
  JGymCard,
  JHeader,
  JLessons,
  JNote,
  JPostit,
  JSectionTitle,
  JStudyCard,
  JWeek,
} from "@/components/journal/JournalHome";

// Home dello studente, prova del kit «Journal» (16/12/2026, prova 2 di docs/kit-journal/tavole/home-riferimento.png).
// Stessi dati della Home «Notte» (lib/home-server, in parte finti). In sviluppo ?stato=primo|torna mostra lo stato voluto.
// La Home «Notte» è nella storia del branch: i suoi componenti (components/home) restano.
// Telefono: una colonna. Da 1024px: a sinistra post-it e quaderno, a destra la nota; sotto le lezioni.

export default async function HomePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const user = await requireUser();
  const { stato } = await searchParams;
  const data = await getHomeData(user, parseHomePreview(stato));
  const first = data.state === "first";

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8">
      <div className="flex flex-col gap-6">
        <JHeader firstName={data.firstName} returning={!first} rhythm={data.rhythm} />
        <JWeek days={data.week} />
      </div>

      {!data.emailVerified && <EmailReminder />}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-8">
          {data.review && <JPostit review={data.review} />}

          <section aria-labelledby="quaderno" className="flex flex-col gap-4">
            <JSectionTitle id="quaderno" link={{ href: "/my/study", label: "Vedi tutto" }}>
              {first ? "Da dove partiamo?" : "Il tuo quaderno di oggi"}
            </JSectionTitle>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <JStudyCard resume={data.studyResume} />
              <JGymCard exercise={data.dailyExercise} />
            </div>
          </section>
        </div>

        <aside aria-label="La tua nota" className="flex min-w-0 flex-col gap-6 lg:pt-3">
          <JNote />
        </aside>
      </div>

      <JLessons lessons={data.videoLessons} title={first ? "Lezioni brevi per cominciare" : "Riguarda le lezioni"} />
    </div>
  );
}
