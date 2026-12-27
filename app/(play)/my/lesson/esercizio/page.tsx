import Link from "next/link";
import { FlowScreen, TertiaryAction } from "@/components/flow/Flow";
import { StudyHeader } from "@/components/study-mvp/Study";
import { EXERCISE as T, EXERCISES, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 10 · Alla fine sceglie l'esercizio (mockup studia/20-Lezione-9-Versione).
// «Una versione intera» porta a Versione (/my/version/obiettivo, nel branch di Versione).
export default function Page() {
  const all = [...EXERCISES, { ...T.dice, href: R.dice }];
  return (
    <FlowScreen header={<StudyHeader back={R.proCases} step={5} />} footer={<TertiaryAction href={R.end}>{T.tomorrow}</TertiaryAction>}>
      <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
      <ul className="flex flex-1 flex-col justify-center gap-3.5">
        {all.map((e) => (
          <li key={e.title}>
            <Link
              href={e.href}
              className="flex items-center gap-4 rounded-[22px] border-2 border-j-note-solid bg-j-note-solid p-5 text-[#fff] no-underline hover:border-j-tertiary"
            >
              <span aria-hidden="true" className="text-[34px] leading-none">
                {e.emoji}
              </span>
              <span className="flex flex-col gap-1">
                <b className="text-[19px] font-extrabold">{e.title}</b>
                <span className="text-[15px] text-j-muted-soft">{e.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </FlowScreen>
  );
}
