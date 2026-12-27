import { FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, TRY_RIGHT as T } from "@/lib/mvp/studia";

// Studia nuova 6d · Se non c'è nessun errore (mockup studia/15-Lezione-6d-Giusto). «Segnala»: TODO backend.
export default function Page() {
  return (
    <FlowScreen
      header={<StudyHeader back={R.trySentences} step={3} />}
      footer={
        <>
          <PrimaryAction href={R.repeatIntro}>{T.cta}</PrimaryAction>
          <div className="flex items-center justify-center gap-1">
            <p className="text-[14px] text-j-muted-soft">
              <span aria-hidden="true">🧪 </span>
              {T.ai}
            </p>
            <button type="button" className="min-h-11 px-2 text-[14px] font-bold text-j-tertiary underline underline-offset-4">
              {T.report}
            </button>
          </div>
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <p aria-hidden="true" className="text-[110px] leading-none">
          {T.emoji}
        </p>
        <h1 className="text-[42px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[20px] leading-snug">{T.text}</p>
      </div>
    </FlowScreen>
  );
}
