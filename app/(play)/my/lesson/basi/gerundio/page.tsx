import { Board, BoardLabel, BoardLine, BoardScreen, StudyHeader } from "@/components/study-mvp/Study";
import { GERUND_BOARD as T, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Basi di italiano 4 · La lavagna del gerundio (mockup studia/31-Basi-4-Gerundio)
export default function Page() {
  return (
    <BoardScreen
      header={<StudyHeader back={R.basics} step={2} />}
      next={R.whatVideo}
      board={
        <Board label="La lavagna: il gerundio">
          <p aria-hidden="true" className="text-[46px] leading-tight">
            {T.emoji}
          </p>
          <p className="text-[36px] font-extrabold leading-[1.1]">
            {T.line}
            <br />
            <span className="text-[#F2C6DE]">{T.word}</span>
          </p>
          <p className="pt-2 text-[18px] font-semibold text-[#D5EBE0]">{T.note}</p>
          <BoardLine />
          <BoardLabel>{T.ends}</BoardLabel>
          <p className="whitespace-pre text-[32px] font-extrabold text-[#F2C6DE]">{T.endings}</p>
          <p className="text-[18px] font-semibold">{T.examples}</p>
        </Board>
      }
    />
  );
}
