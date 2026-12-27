import { PartTabs, StudyHeader, VoiceScreen } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, REWATCH_BOARD, WHAT_VOICE as T } from "@/lib/mvp/studia";

// Studia nuova 3c · Che cos'è: lo ripete a voce (mockup studia/06-Lezione-3b-Ripeti)
export default function Page() {
  return (
    <VoiceScreen
      header={<StudyHeader back={R.whatBoard} step={2} />}
      tabs={<PartTabs current={0} done={0} />}
      title={T.title}
      lead={T.lead}
      next={R.formVideo}
      back={R.whatBoard}
      backLabel={REWATCH_BOARD}
    />
  );
}
