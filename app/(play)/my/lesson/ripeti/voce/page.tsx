import { PartTabs, StudyHeader, VoiceScreen } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, REPEAT_VOICE as T, REWATCH_BOARDS } from "@/lib/mvp/studia";

// Studia nuova 7b · Ripete tutto a voce (mockup studia/17-Lezione-5-Traduce)
export default function Page() {
  return (
    <VoiceScreen
      header={<StudyHeader back={R.repeatIntro} step={3} />}
      tabs={<PartTabs current={null} done={3} />}
      title={T.title}
      next={R.pro}
      back={R.whatBoard}
      backLabel={REWATCH_BOARDS}
    />
  );
}
