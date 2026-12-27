import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { WordTable } from "@/components/study-mvp/Interactive";
import { StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, LISTS as T } from "@/lib/mvp/studia";

// Parole da sapere 3 · Dice il significato senza guardare (mockup studia/35-Liste-3-Senza-guardare).
// La dice a voce o a mente, poi «Controlla» mostra la traduzione. Poi «Prova a tradurre».
export default function Page() {
  return (
    <FlowScreen
      header={<StudyHeader back={R.verbs} step={3} />}
      footer={
        <>
          <PrimaryAction href={R.tryIntro}>{T.test.cta}</PrimaryAction>
          <TertiaryAction href={R.verbs}>{T.test.back}</TertiaryAction>
        </>
      }
    >
      <h1 className="text-[32px] font-extrabold leading-tight">{T.test.title}</h1>
      <WordTable rows={T.verbs.rows} latin={T.latin} italian={T.italian} test={{ check: T.test.check, shown: T.test.shown }} />
    </FlowScreen>
  );
}
