import Link from "next/link";
import { FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { WordTable } from "@/components/study-mvp/Interactive";
import { StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, LISTS as T } from "@/lib/mvp/studia";

// Parole da sapere 1 · I verbi, dopo la lavagna (mockup studia/33-Liste-1-Verbi). Lista vuota = niente schermata (DECISIONI).
export default function Page() {
  const tabs = [
    { key: "verbs", label: T.verbs.tab, href: R.verbs },
    { key: "nouns", label: T.nouns.tab, href: R.nouns },
  ];
  return (
    <FlowScreen header={<StudyHeader back={R.translateBoard} step={3} />} footer={<PrimaryAction href={R.noLook}>{T.cta}</PrimaryAction>}>
      <h1 className="text-[32px] font-extrabold leading-tight">{T.title}</h1>
      <nav aria-label="Liste di parole" className="flex gap-2.5">
        {tabs.map((t) => {
          const on = t.key === "verbs";
          return (
            <Link
              key={t.key}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-5 text-[17px] font-bold no-underline ${on ? "bg-[#fff] text-j-ink" : "bg-j-control text-[#fff]"}`}
            >
              {t.label}
            </Link>
          );
        })}
      </nav>
      <WordTable rows={T.verbs.rows} latin={T.latin} italian={T.italian} more={T.verbs.more} />
    </FlowScreen>
  );
}
