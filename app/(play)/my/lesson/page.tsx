import { FlowScreen, PrimaryAction, RoundButton } from "@/components/flow/Flow";
import { LESSON_ROUTES as R, PATH as T, TOPIC } from "@/lib/mvp/studia";

// Studia nuova 1 · Il percorso, in 5 passi (mockup studia/01-Lezione-1-Percorso).
// «←» torna a Studia (/my/study, che resta com'è).
export default function LessonPathPage() {
  return (
    <FlowScreen
      footer={
        <>
          <PrimaryAction href={R.book}>{T.cta}</PrimaryAction>
          <p className="text-center text-[15px] text-j-muted-soft">{T.note}</p>
        </>
      }
    >
      <header className="flex items-center gap-3.5">
        <RoundButton kind="back" label="Indietro" href={R.study} />
        <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-muted-soft">{T.eyebrow}</p>
      </header>
      <h1 className="pt-2 text-[36px] font-extrabold leading-tight">{TOPIC}</h1>
      <ol className="flex flex-1 flex-col justify-center gap-6">
        {T.steps.map((s, i) => (
          <li key={s.title} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className={`flex size-11 shrink-0 items-center justify-center rounded-full text-[18px] font-extrabold ${i === 0 ? "bg-[#F0B4D0] text-j-ink" : "bg-j-control"}`}
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-0.5">
              <p className={i === 0 ? "text-[20px] font-extrabold" : "text-[18px] font-semibold"}>
                <span className="sr-only">Passo {i + 1}: </span>
                {s.title}
              </p>
              <p className="text-[15px] text-j-muted-soft">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </FlowScreen>
  );
}
