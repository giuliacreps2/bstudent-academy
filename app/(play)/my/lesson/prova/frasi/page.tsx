import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { SentenceCard, StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, REWATCH_BOARD, TRY as T } from "@/lib/mvp/studia";

// Studia nuova 6b · Traduce per iscritto, tre frasi (mockup studia/13-Lezione-6-Esempi).
// Le due frasi già fatte restano sopra; «Controlla» porta alla correzione (con un errore, come nel mockup).
export default function Page() {
  return (
    <FlowScreen
      gap="gap-3"
      header={<StudyHeader back={R.tryIntro} step={3} />}
      footer={
        <>
          <PrimaryAction href={R.tryCorrection}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.translateBoard}>{REWATCH_BOARD}</TertiaryAction>
        </>
      }
    >
      {T.sentences.map((s, i) => (
        <SentenceCard key={s.source} s={s} id={`frase-${i}`} />
      ))}
    </FlowScreen>
  );
}
