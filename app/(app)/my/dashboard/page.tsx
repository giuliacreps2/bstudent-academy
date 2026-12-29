import { cookies } from "next/headers";
import { isAdmin, requireUser } from "@/lib/api-server";
import { getHomeData } from "@/lib/home-server";
import { SubscriptionAlert } from "@/components/home/SubscriptionAlert";
import { NotificationBell } from "@/components/home/NotificationBell";
import { PackButton } from "@/components/home/PackButton";
import { HomeTop } from "@/components/home/HomeTop";
import { JHeader, JLessons } from "@/components/journal/JournalHome";
import { JSearch } from "@/components/journal/JournalSearch";
import { JWeek } from "@/components/journal/JournalWeek";
import { JBackpack } from "@/components/journal/JournalBackpack";
import { JNotebooks } from "@/components/journal/HomeNotebooks";
import { JPacks } from "@/components/journal/HomePacks";
import { TopBar } from "@/components/navigation/TopBar";
import { NAV_COOKIE, NAV_OPEN } from "@/lib/navPreference";

// Home dello studente, kit «Journal» (mockup definitivi: home-computer-icone.png e home-telefono-icone.png, 28/12/2026).
// Stessi dati della Home «Notte» (lib/home-server, in parte finti). In sviluppo ?stato= mostra lo stato voluto (elenco in lib/mvp/homeStates).
// In alto comanda sempre una cosa sola: quale, lo decide lib/homeTop; la disegna components/home/HomeTop.
// Sopra, solo l'avviso dell'abbonamento che scade; gli altri avvisi stanno nella campanella (components/home/NotificationBell). Sotto, la card del consiglio (TipCard) quando non c'è un ripasso da fare.
// Poi il carosello dei quaderni, lo zaino con la scatola degli sticker e le lezioni.
// Le colonne dipendono dallo spazio della Home (@container/home), non dello schermo, perché la barra si apre e si chiude:
// sotto 860px una colonna; da 860px zaino e bustine a destra, in una card sola larga 330px.

export default async function HomePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const user = await requireUser();
  const { stato } = await searchParams;
  const data = await getHomeData(user, stato);
  const { first, trialActive } = data;
  const navOpen = (await cookies()).get(NAV_COOKIE)?.value === NAV_OPEN;

  return (
    <>
      {/* Fuori da @container/home: lì dentro non sarebbe larga quanto lo schermo */}
      <TopBar menu="sidebar" navOpen={navOpen} search={<JSearch locked={!trialActive} className="lg:w-full" />}>
        <NotificationBell notices={data.notices} closeValue={data.closeValue} />
        <PackButton packs={data.packs} trialActive={trialActive} />
      </TopBar>
      <div className="@container/home flex flex-col gap-8 pt-[56px] md:pt-[72px] xl:-mx-5">
        <div className="flex flex-col gap-5 md:gap-7">
          <JHeader firstName={data.firstName} returning={!first} showAdminLink={isAdmin(user)} />
          <JWeek days={data.week} />
        </div>

        {data.subscriptionEnds && <SubscriptionAlert date={data.subscriptionEnds} />}

        <div className="grid grid-cols-1 gap-8 @min-[860px]/home:grid-cols-[minmax(0,1fr)_330px] @min-[860px]/home:gap-10">
          <div className="flex min-w-0 flex-col gap-8">
            <HomeTop key={data.top.kind} data={data} />
            <JNotebooks resume={data.studyResume} series={data.series} locked={!trialActive} />
          </div>

          <aside
            aria-label="Il tuo zaino e la tua collezione"
            className="flex min-w-0 flex-col gap-3 @min-[860px]/home:mt-3 @min-[860px]/home:gap-0 @min-[860px]/home:self-start @min-[860px]/home:rounded-[32px] @min-[860px]/home:bg-j-note"
          >
            <JBackpack firstName={data.firstName} />
            <JPacks packs={data.packs} />
          </aside>
        </div>

        <JLessons lessons={data.videoLessons} title={first ? "Lezioni brevi per cominciare" : "Riguarda le lezioni"} locked={!trialActive} />
      </div>
    </>
  );
}
