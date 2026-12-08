import { requireUser } from "@/lib/api-server";
import { getHomeData, parseHomePreview } from "@/lib/home-server";
import { HomeHeader } from "@/components/home/HomeHeader";
import { WeekPlan } from "@/components/home/WeekPlan";
import { RhythmWeek } from "@/components/home/RhythmWeek";
import { CommitmentCard } from "@/components/home/CommitmentCard";
import { LastTopicCard, StartCards } from "@/components/home/StartCards";
import { DailyExerciseCard, StudyResumeCard } from "@/components/home/ResumeCards";
import { VideoLessons } from "@/components/home/VideoLessons";
import { NotesCard, YouCard } from "@/components/home/CharacterColumn";
import { EmailReminder } from "@/components/home/EmailReminder";
import type { HomeData } from "@/types/home";

// Home dello studente (Home rivista 8/12/2026, kit «BStudent Notte»; specifica in nuova-home/README.NuovaHome.md).
// Due stati: primo accesso (Home01, «Da dove partiamo?» con le 2 porte) e chi torna (Home02).
// In sviluppo ?stato=primo|torna mostra lo stato voluto.
// I vecchi componenti della dashboard (components/dashboard) non sono più usati qui; i file restano.

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display text-[17px] font-extrabold text-on-scene">
      {children}
    </h2>
  );
}

/** Colonna destra da 768px: Il tuo ritmo · Tu · I tuoi appunti */
function SideColumn({ data }: { data: HomeData }) {
  const first = data.state === "first";
  return (
    <aside aria-label="Il tuo ritmo, i tuoi livelli e i tuoi appunti" className="hidden min-w-0 flex-col gap-4 md:flex">
      <RhythmWeek week={data.week} rhythm={data.rhythm} first={first} />
      <YouCard character={data.character} subjectLevel={data.subjectLevel} skills={data.skills} first={first} />
      <NotesCard empty={first} />
    </aside>
  );
}

/**
 * Telefono: «I tuoi appunti» dopo la card principale. Scorrendo resta attaccata sotto la barra in alto
 * fino alla fine della colonna. Livello e skill («Tu») sul telefono non ci sono: si raggiungono dal badge
 * del personaggio (TODO, da sviluppare più avanti).
 */
function PhoneNotes({ empty }: { empty: boolean }) {
  return (
    <div className="sticky top-16 z-30 md:hidden">
      <NotesCard empty={empty} />
    </div>
  );
}

export default async function HomePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const user = await requireUser();
  const { stato } = await searchParams;
  const data = await getHomeData(user, parseHomePreview(stato));

  const first = data.state === "first";

  return (
    <div className="flex w-full flex-col gap-6">
      <HomeHeader firstName={data.firstName} returning={!first} rhythm={data.rhythm} xp={data.xp} character={data.character} />

      {!data.emailVerified && <EmailReminder />}

      <WeekPlan days={data.agenda} />

      {/* Telefono: il Ritmo subito sotto il calendario; da 768px sta nella colonna destra */}
      <RhythmWeek week={data.week} rhythm={data.rhythm} first={first} className="flex md:hidden" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        <div className="flex min-w-0 flex-col gap-6 md:col-span-2">
          {first ? (
            <>
              <section aria-labelledby="inizio" className="flex flex-col gap-3">
                <SectionTitle id="inizio">Da dove partiamo?</SectionTitle>
                <StartCards />
              </section>
              <PhoneNotes empty />
              <VideoLessons lessons={data.videoLessons} title="Lezioni brevi per cominciare" />
            </>
          ) : (
            <>
              {data.review && (
                <section aria-label="Per la scuola">
                  <CommitmentCard review={data.review} />
                </section>
              )}

              <LastTopicCard />

              <PhoneNotes empty={false} />

              {(data.studyResume || data.dailyExercise) && (
                <section aria-labelledby="riprendi" className="flex flex-col gap-3">
                  <SectionTitle id="riprendi">Riprendi da dove avevi lasciato</SectionTitle>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {data.studyResume && <StudyResumeCard resume={data.studyResume} />}
                    {data.dailyExercise && <DailyExerciseCard exercise={data.dailyExercise} />}
                  </div>
                </section>
              )}

              <VideoLessons lessons={data.videoLessons} title="Riguarda le lezioni" />
            </>
          )}
        </div>

        <SideColumn data={data} />
      </div>
    </div>
  );
}
