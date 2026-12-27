import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { StudyHeader } from "@/components/study-mvp/Study";
import { BOOK as T, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 2 · Prima di tutto, il suo libro (mockup studia/02-Lezione-2-Libro)
export default function LessonBookPage() {
  return (
    <FlowScreen
      header={<StudyHeader back={R.path} step={1} />}
      footer={
        <>
          <PrimaryAction href={R.words}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.words}>{T.noBook}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <p aria-hidden="true" className="text-[120px] leading-none">
          {T.emoji}
        </p>
        <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[19px] leading-snug text-j-muted-soft">{T.text}</p>
      </div>
    </FlowScreen>
  );
}
