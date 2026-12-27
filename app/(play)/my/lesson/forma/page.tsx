import { FlowScreen } from "@/components/flow/Flow";
import { VideoPlayer } from "@/components/flow/VideoPlayer";
import { PartTabs, StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, VIDEO } from "@/lib/mvp/studia";

// Studia nuova 4 · Come si forma: il video (mockup studia/07-Lezione-3-Video-u0v7).
// Il video vero non c'è: come nel mockup, il tasto della pausa porta alla lavagna (DOMANDE.md).
export default function Page() {
  return (
    <FlowScreen header={<StudyHeader back={R.whatVoice} step={2} />}>
      <PartTabs current={1} done={1} />
      <VideoPlayer
        emoji={VIDEO.emoji}
        elapsed={VIDEO.elapsed}
        total={VIDEO.total}
        progress={VIDEO.progress}
        coverHeight={400}
        nextHref={R.formBoard}
        footer={
          <div className="flex flex-col items-center gap-1 pt-4">
            {/* TODO (DOMANDE.md): la trascrizione non è nel mockup */}
            <button type="button" className="min-h-11 px-2 text-[16px] font-bold text-j-tertiary underline underline-offset-4">
              {VIDEO.transcript}
            </button>
          </div>
        }
      />
    </FlowScreen>
  );
}
