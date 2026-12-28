import { isAdmin, requireUser } from "@/lib/api-server";
import { getHomeData } from "@/lib/home-server";
import { SubscriptionLine } from "@/components/home/SubscriptionLine";
import { HomeTop } from "@/components/home/HomeTop";
import {
  JHeader,
  JLessons,
  JTip,
} from "@/components/journal/JournalHome";
import { JWeek } from "@/components/journal/JournalWeek";
import { JBackpack } from "@/components/journal/JournalBackpack";
import { JNotebooks } from "@/components/journal/HomeNotebooks";
import { JPacks } from "@/components/journal/HomePacks";

// Home dello studente, kit «Journal» (mockup definitivi: home-computer-icone.png e home-telefono-icone.png, 28/12/2026).
// Stessi dati della Home «Notte» (lib/home-server, in parte finti). In sviluppo ?stato= mostra lo stato voluto (elenco in lib/mvp/homeStates).
// In alto comanda sempre una cosa sola: quale, lo decide lib/homeTop; la disegna components/home/HomeTop.
// Sopra, al massimo la riga dell'abbonamento; gli altri avvisi stanno nella campanella (components/home/NotificationBell). Sotto, il consiglio di oggi quando non c'è un ripasso da fare.
// Poi il carosello dei quaderni, lo zaino con la scatola degli sticker e le lezioni.
// Le colonne dipendono dallo spazio della Home (@container/home), non dello schermo, perché la barra si apre e si chiude:
// sotto 860px una colonna; da 860px zaino e bustine a destra, in una card sola larga 330px.

export default async function HomePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const user = await requireUser();
  const { stato } = await searchParams;
  const data = await getHomeData(user, stato);
  const { first, trialActive } = data;

  return (
    <div className="@container/home flex flex-col gap-8 xl:-mx-5">
      <div className="flex flex-col gap-5 md:gap-7">
        <JHeader firstName={data.firstName} returning={!first} packs={data.packs} trialActive={trialActive} notices={data.notices} closeValue={data.closeValue} showAdminLink={isAdmin(user)} />
        <JWeek days={data.week} />
      </div>

      {data.subscriptionEnds && <SubscriptionLine date={data.subscriptionEnds} />}

      <div className="grid grid-cols-1 gap-8 @min-[860px]/home:grid-cols-[minmax(0,1fr)_330px] @min-[860px]/home:gap-10">
        <div className="flex min-w-0 flex-col gap-8">
          <HomeTop key={data.top.kind} data={data} />
          {data.tip && <JTip tip={data.tip} canChoose={trialActive} />}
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
  );
}
