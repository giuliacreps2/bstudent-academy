import { ArrowRight } from "lucide-react";
import { cookies } from "next/headers";
import Link from "next/link";
import { COLS_4_2, FlowTitle } from "@/components/flow/Flow";
import { Button } from "@/components/journal/Button";
import { JSearch } from "@/components/journal/JournalSearch";
import { TopBar } from "@/components/navigation/TopBar";
import { NotesButton } from "@/components/version/GradeToNotes";
import { PackFlight, StepPackButton } from "@/components/version/PackStep";
import { requireUser } from "@/lib/api-server";
import { getHomeData } from "@/lib/home-server";
import { FLOW_ROUTES as R, NEXT } from "@/lib/mvp/versionFlow";
import { NAV_COOKIE, NAV_OPEN } from "@/lib/navPreference";
import { studyTopicHref } from "@/lib/study";

const errorsText = (n: number) => (n === 1 ? "1 errore" : `${n} errori`);

// Versione 6b · E adesso. La concentrazione è finita: torna la navigazione, con la barra della Home e Appunti al posto della campanella (Giulia, 30/12/2026).
// In ordine d'importanza: ripassare l'argomento con più errori (l'unico bottone), gli altri argomenti, un'altra versione.
// Gli argomenti sono in rosa come Studia, al massimo 5. La bustina si colora e vola nella barra; con ?bustina=vinta si vede la terza versione
export default async function VersionNextPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { trialActive } = await getHomeData(await requireUser());
  const navOpen = (await cookies()).get(NAV_COOKIE)?.value === NAV_OPEN;
  const packs = (await searchParams).bustina === "vinta" ? NEXT.packWon : NEXT.pack;
  const [first, ...others] = NEXT.topics.slice(0, NEXT.maxTopics);
  return (
    <>
      <TopBar menu="sidebar" navOpen={navOpen} search={<JSearch locked={!trialActive} className="lg:w-full" />}>
        <NotesButton />
        <StepPackButton packs={packs} trialActive={trialActive} />
      </TopBar>
      <PackFlight packs={packs} />
      <div className="@container flex flex-col gap-6 pt-[56px] md:pt-[72px]">
        <FlowTitle>{NEXT.title}</FlowTitle>
        <div className={`${COLS_4_2} items-start`}>
          <div className="flex flex-col gap-3">
            <section aria-labelledby="da-fare" className="j-on-paper flex flex-col items-start gap-2 rounded-j-sheet bg-j-studia p-5 text-j-ink md:p-6">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.1em]">{NEXT.label}</p>
              <h2 id="da-fare" className="text-[38px] font-extrabold leading-[1.05] tracking-[-0.01em] [overflow-wrap:anywhere]">
                {first.title}
              </h2>
              <p className="text-[17px] leading-snug text-j-ink-muted">{errorsText(first.errors)}</p>
              <Button href={studyTopicHref(first.slug)} surface="paper" className="mt-3 w-full md:w-auto">
                {NEXT.cta}
                <ArrowRight aria-hidden="true" size={18} strokeWidth={2.75} className="shrink-0" />
              </Button>
            </section>
            {others.map((topic) => (
              <Link
                key={topic.slug}
                href={studyTopicHref(topic.slug)}
                className="j-on-paper group flex items-center justify-between gap-4 rounded-j-note bg-j-studia px-5 py-4 text-j-ink md:px-6"
              >
                <span className="min-w-0">
                  <span className="block text-[17px] font-extrabold leading-snug group-hover:underline group-hover:underline-offset-4">{topic.title}</span>
                  <span className="block text-[15px] leading-snug text-j-ink-muted">{errorsText(topic.errors)}</span>
                </span>
                <ArrowRight aria-hidden="true" size={20} strokeWidth={2.75} className="shrink-0" />
              </Link>
            ))}
          </div>
          <Link
            href={R.choice}
            className="group flex items-center justify-between gap-4 rounded-j-note bg-j-note-solid p-5 text-j-on-night transition-colors hover:bg-j-note-solid-hover motion-reduce:transition-none md:p-6"
          >
            <span className="min-w-0">
              <span className="block text-[22px] font-extrabold leading-tight">{NEXT.again}</span>
              {packs.done > 0 && (
                <span className="mt-1 block text-[17px] leading-snug text-j-on-night-muted">
                  {packs.done} su {packs.total} per la bustina
                </span>
              )}
            </span>
            <ArrowRight aria-hidden="true" size={22} strokeWidth={2.75} className="shrink-0" />
          </Link>
        </div>
      </div>
    </>
  );
}
