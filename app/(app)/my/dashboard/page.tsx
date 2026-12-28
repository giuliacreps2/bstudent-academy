import { isAdmin, requireUser } from "@/lib/api-server";
import { getHomeData, parseHomePreview } from "@/lib/home-server";
import { EmailReminder } from "@/components/home/EmailReminder";
import {
  JAskEvent,
  JHeader,
  JLessons,
  JNote,
  JPostit,
  JSectionTitle,
  JSeriesCard,
  JStudyCard,
  JTip,
} from "@/components/journal/JournalHome";
import { JWeek } from "@/components/journal/JournalWeek";
import { JBackpack } from "@/components/journal/JournalBackpack";
import { JStickers } from "@/components/journal/JournalStickers";
import { HOME_STICKERS } from "@/lib/mvp/home";

// Home dello studente, kit «Journal» (tavola 06 approvata: docs/kit-journal/tavole/06-home-completa.png).
// Stessi dati della Home «Notte» (lib/home-server, in parte finti). In sviluppo ?stato=primo|torna|libero mostra lo stato voluto.
// In alto comanda sempre una cosa sola (flussi 1, 2 e 9 del canvas):
//   - verifica in arrivo: il post-it, con la nota di quella verifica;
//   - nessuna verifica: la domanda «Ti hanno dato una verifica?» e il consiglio di oggi (?stato=libero).
// Poi Studia e Serie: la Palestra non c'è più (24/12/2026).
// Telefono e tablet verticale: una colonna. Da 1024px: nota e zaino a destra; sotto le lezioni.
// Lo zaino (tavola 08) sta subito dopo la nota; dentro ci sono diario e quaderno. «Il tuo diario» (JDiary)
// non è più in Home ma il componente resta in JournalHome. Nota e zaino compaiono in due punti:
// uno solo è visibile per volta (lg:hidden / hidden lg:flex).
// «I tuoi sticker» sta sopra lo zaino (mockup/home/sticker-*, 27/12/2026): dati di esempio in lib/mvp/home.

export default async function HomePage({ searchParams }: { searchParams: Promise<{ stato?: string }> }) {
  const user = await requireUser();
  const { stato } = await searchParams;
  const data = await getHomeData(user, parseHomePreview(stato));
  const first = data.state === "first";

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-8">
      <div className="flex flex-col gap-5">
        <JHeader firstName={data.firstName} returning={!first} rhythm={data.rhythm} showAdminLink={isAdmin(user)} />
        <JWeek days={data.week} />
      </div>

      {!data.emailVerified && <EmailReminder />}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-8">
          {data.review ? <JPostit review={data.review} /> : <JAskEvent first={first} />}
          {data.tip && <JTip tip={data.tip} />}

          <div className="flex flex-col gap-5 lg:hidden">
            {data.review && <JNote id="nota-telefono" note={data.note} review={data.review} />}
            <JStickers stickers={HOME_STICKERS} />
            <JBackpack firstName={data.firstName} />
          </div>

          <section aria-labelledby="quaderno" className="flex flex-col gap-4">
            <JSectionTitle id="quaderno" link={{ href: "/my/study", label: "Vai a Studia" }}>
              {first ? "Da dove partiamo?" : "Continua da qui"}
            </JSectionTitle>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <JStudyCard resume={data.studyResume} />
              <JSeriesCard series={data.series} />
            </div>
          </section>

        </div>

        <aside aria-label="La nota e il tuo zaino" className={`hidden min-w-0 flex-col gap-5 lg:flex ${data.review ? "lg:pt-3" : ""}`}>
          {data.review && <JNote id="nota-computer" note={data.note} review={data.review} />}
          <JStickers stickers={HOME_STICKERS} />
          <JBackpack firstName={data.firstName} />
        </aside>
      </div>

      <JLessons lessons={data.videoLessons} title={first ? "Lezioni brevi per cominciare" : "Riguarda le lezioni"} />
    </div>
  );
}
