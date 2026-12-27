import { Board, BoardLine, BoardScreen, PartTabs, StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, REWATCH_VIDEO, WHAT_BOARD as T } from "@/lib/mvp/studia";

// Studia nuova 3b · Che cos'è: la lavagna (mockup studia/05-Lezione-3c-Confronta)
export default function Page() {
  return (
    <BoardScreen
      header={<StudyHeader back={R.whatVideo} step={2} />}
      title={<PartTabs current={0} done={0} />}
      next={R.whatVoice}
      back={R.whatVideo}
      backLabel={REWATCH_VIDEO}
      board={
        <Board label="La lavagna: che cos'è">
          <p className="text-[42px] font-extrabold leading-tight">{T.latin}</p>
          <p className="text-[19px] font-bold text-[#F2C6DE]">{T.question}</p>
          <p className="pt-3 text-[23px] font-semibold">{T.main}</p>
          <p className="text-[17px] text-[#D5EBE0]">{T.mainLabel}</p>
          <BoardLine />
          <p className="text-[19px] font-semibold leading-snug">{T.note}</p>
        </Board>
      }
    />
  );
}
