import Link from "next/link";
import { requireUser } from "@/lib/api-server";
import { getHomeData, parseHomePreview } from "@/lib/home-server";
import { HomeHeader, rechargeTime } from "@/components/home/HomeHeader";
import { WeekPlan } from "@/components/home/WeekPlan";
import { RhythmWeek } from "@/components/home/RhythmWeek";
import { CommitmentCard, SetupStudyCard } from "@/components/home/CommitmentCard";
import { ChallengeCard, ExploreCards, MissionCard } from "@/components/home/ResumeCards";
import { VideoLessons } from "@/components/home/VideoLessons";
import { CharacterStage, NotesCard } from "@/components/home/CharacterColumn";
import { EmailReminder } from "@/components/home/EmailReminder";

// Home dello studente (wireframe tablet/desktop 8/12/2026, kit «BStudent Notte»).
// Tre stati: primo accesso, con un impegno, a zero vite (l'impegno resta in cima: la Palestra non usa vite).
// In sviluppo ?stato=primo|impegno|zero-vite mostra lo stato voluto.
// I vecchi componenti della dashboard (components/dashboard) non sono più usati qui; i file restano.

function SectionTitle({ id, children, action }: { id: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 id={id} className="font-display text-[17px] font-extrabold text-on-scene">
        {children}
      </h2>
      {action}
    </div>
  );
}

export default async function HomePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const user = await requireUser();
  const { stato } = await searchParams;
  const data = await getHomeData(user, parseHomePreview(stato));

  const first = data.state === "first";
  const noLives = data.lives.lives === 0;

  return (
    <div className="flex w-full flex-col gap-6">
      <HomeHeader
        firstName={data.firstName}
        returning={!first}
        showSearch={!first}
        lives={data.lives}
        rhythm={data.rhythm}
        xp={data.xp}
        character={data.character}
      />

      {!data.emailVerified && <EmailReminder />}

      <WeekPlan days={data.agenda} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
        <div className="flex min-w-0 flex-col gap-6 md:col-span-2">
          {first ? (
            <>
              <section aria-labelledby="inizio" className="flex flex-col gap-2">
                <SectionTitle id="inizio">Si comincia da qui</SectionTitle>
                <SetupStudyCard />
              </section>
              {/* Telefono: lo streak sotto la card principale; da 768px sta nella colonna destra */}
              <RhythmWeek week={data.week} rhythm={data.rhythm} className="flex md:hidden" />
              <section aria-labelledby="occhiata" className="flex flex-col gap-2">
                <SectionTitle id="occhiata">Se vuoi dare un&apos;occhiata da qui</SectionTitle>
                <ExploreCards />
              </section>
            </>
          ) : (
            <>
              <section aria-labelledby="scuola" className="flex flex-col gap-2">
                <SectionTitle
                  id="scuola"
                  action={
                    <Link href="/my/calendar" className="text-sm font-bold text-on-scene underline-offset-4 hover:underline">
                      Modifica impegni ›
                    </Link>
                  }
                >
                  Per la scuola
                </SectionTitle>
                {data.commitment ? <CommitmentCard commitment={data.commitment} /> : <SetupStudyCard />}
              </section>

              {/* Telefono: lo streak sotto l'impegno, come nella schermata home-notte; da 768px sta nella colonna destra */}
              <RhythmWeek week={data.week} rhythm={data.rhythm} className="flex md:hidden" />

              <section aria-labelledby="riprendi" className="flex flex-col gap-2">
                <SectionTitle id="riprendi">Riprendi da dove avevi lasciato</SectionTitle>
                <div className="grid gap-4 sm:grid-cols-2">
                  <ChallengeCard challenge={data.challenge} />
                  {data.mission && (
                    <MissionCard mission={data.mission} noLives={noLives} backAt={rechargeTime(data.lives)} />
                  )}
                </div>
              </section>

              <VideoLessons lessons={data.videoLessons} />
            </>
          )}
        </div>

        <aside aria-label="Il tuo Ritmo, il tuo personaggio e i tuoi appunti" className="flex min-w-0 flex-col gap-4">
          <RhythmWeek week={data.week} rhythm={data.rhythm} className="hidden md:flex" />
          {/* Sul telefono il personaggio è il badge accanto al saluto */}
          <CharacterStage character={data.character} className="hidden md:flex" />
          <NotesCard empty={first} />
        </aside>
      </div>
    </div>
  );
}
