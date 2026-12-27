import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { SentenceCard, StudyHeader } from "@/components/study-mvp/Study";
import { LINES as T, LESSON_ROUTES as R, REWATCH_BOARDS, TRY } from "@/lib/mvp/studia";

// Studia nuova 10d · Esercizio 1: qualche riga dal latino (mockup studia/23-Lezione-9b-Righe)
export default function Page() {
  return (
    <FlowScreen
      gap="gap-3"
      header={<StudyHeader back={R.exercise} step={5} />}
      footer={
        <>
          <PrimaryAction href={R.linesCorrection}>{TRY.cta}</PrimaryAction>
          <TertiaryAction href={R.whatBoard}>{REWATCH_BOARDS}</TertiaryAction>
        </>
      }
    >
      <p className="text-[17px] font-semibold">{T.note}</p>
      {T.sentences.map((s, i) => (
        <SentenceCard key={s.source} s={s} id={`frase-${i}`} />
      ))}
      <p className="text-[16px] text-j-muted-soft">{T.hint}</p>
    </FlowScreen>
  );
}
