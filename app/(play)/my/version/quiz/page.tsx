import Link from "next/link";
import { FlowHeader, FlowScreen, FlowTitle } from "@/components/flow/Flow";
import { QUIZ, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 1b · Solo la prima volta (mockup versione/02-Versione-1b-Quiz). Ogni risposta torna all'obiettivo.
export default function VersionQuizPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.goal }} eyebrow={QUIZ.step} />}
      footer={
        <p className="text-center text-[16px] leading-snug text-j-muted-soft">
          {QUIZ.note[0]}
          <br />
          {QUIZ.note[1]}
        </p>
      }
    >
      <FlowTitle>{QUIZ.question}</FlowTitle>
      <ul className="flex flex-col gap-3.5">
        {QUIZ.answers.map((a) => (
          <li key={a.text}>
            <Link
              href={R.goal}
              className="flex min-h-[72px] items-center gap-4 rounded-[24px] bg-j-note-solid px-6 py-4 text-[20px] font-bold hover:bg-j-note-solid-hover"
            >
              <span aria-hidden="true" className="text-[30px] leading-none">
                {a.emoji}
              </span>
              {a.text}
            </Link>
          </li>
        ))}
      </ul>
    </FlowScreen>
  );
}
