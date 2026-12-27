import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { SentenceCard, StudyHeader } from "@/components/study-mvp/Study";
import { TO_LATIN as T, LESSON_ROUTES as R, REWATCH_BOARDS, TRY } from "@/lib/mvp/studia";

// Studia nuova 10f · Esercizio 2: dall’italiano al latino (mockup studia/25-Lezione-9c-In-latino)
export default function Page() {
  return (
    <FlowScreen
      gap="gap-3"
      header={<StudyHeader back={R.exercise} step={5} />}
      footer={
        <>
          <PrimaryAction href={R.toLatinCorrection}>{TRY.cta}</PrimaryAction>
          <TertiaryAction href={R.whatBoard}>{REWATCH_BOARDS}</TertiaryAction>
        </>
      }
    >
      {T.sentences.map((s, i) => (
        <SentenceCard key={s.source} s={s} id={`frase-${i}`} />
      ))}
    </FlowScreen>
  );
}
