import { FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { Glossary } from "@/components/study-mvp/Interactive";
import { StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, WORDS as T } from "@/lib/mvp/studia";

// Studia nuova 2b · Le parole difficili (mockup studia/03-Lezione-2b-Parole)
export default function LessonWordsPage() {
  return (
    <FlowScreen header={<StudyHeader back={R.book} step={1} />} footer={<PrimaryAction href={R.whatVideo}>{T.cta}</PrimaryAction>}>
      <h1 className="text-[32px] font-extrabold leading-[1.15]">{T.title}</h1>
      <Glossary list={T.list} open={T.open} />
    </FlowScreen>
  );
}
