import { Board, BoardLabel, BoardLine, BoardScreen, PartTabs, StudyHeader } from "@/components/study-mvp/Study";
import { FORM_BOARD as T, LESSON_ROUTES as R, REWATCH_VIDEO } from "@/lib/mvp/studia";

// Studia nuova 4b · Come si forma: la lavagna (mockup studia/08-Lezione-6b-Lavagna)
export default function Page() {
  return (
    <BoardScreen
      header={<StudyHeader back={R.formVideo} step={2} />}
      title={<PartTabs current={1} done={1} />}
      next={R.formMemory}
      back={R.formVideo}
      backLabel={REWATCH_VIDEO}
      board={
        <Board label="La lavagna: come si forma">
          {T.formula.map((f, i) => (
            <p key={f} className={`text-[44px] font-extrabold leading-[1.1] ${i === 2 ? "text-[#F2C6DE]" : ""}`}>
              {f}
            </p>
          ))}
          <BoardLine />
          <BoardLabel>{T.example}</BoardLabel>
          <p className="text-[23px] font-bold">{T.latin}</p>
          <p className="text-[17px] text-[#D5EBE0]">{T.meaning}</p>
        </Board>
      }
    />
  );
}
