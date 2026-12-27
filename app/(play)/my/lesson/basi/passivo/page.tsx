import { Board, BoardLabel, BoardLine, BoardScreen, StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, PASSIVE_BOARD as T } from "@/lib/mvp/studia";

// Basi di italiano 2 · Se sbaglia: la lavagna del passivo (mockup studia/29-Basi-2-Passivo)
export default function Page() {
  return (
    <BoardScreen
      header={<StudyHeader back={R.basics} step={2} />}
      next={R.basicsRetry}
      board={
        <Board label="La lavagna: attivo e passivo">
          <BoardLabel>{T.active.label}</BoardLabel>
          <p aria-hidden="true" className="text-[46px] leading-tight">
            {T.active.emoji}
          </p>
          <p className="text-[25px] font-bold">
            <span className="text-[#F2C6DE]">{T.active.who}</span>
            {T.active.rest}
          </p>
          <BoardLine />
          <BoardLabel>{T.passive.label}</BoardLabel>
          <p aria-hidden="true" className="text-[46px] leading-tight">
            {T.passive.emoji}
          </p>
          <p className="text-[25px] font-bold">
            {T.passive.rest}
            <span className="text-[#F2C6DE]">{T.passive.who}</span>
          </p>
          <p className="pt-3 text-[18px] font-semibold text-[#D5EBE0]">{T.note}</p>
        </Board>
      }
    />
  );
}
