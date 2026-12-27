import { Board, BoardLine, BoardScreen, StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, MODES_BOARD as T } from "@/lib/mvp/studia";

function Rows({ label, rows, pink }: { label: string; rows: string[][]; pink: boolean }) {
  return (
    <>
      <p className="text-[17px] font-semibold text-[#D5EBE0]">{label}</p>
      <ul className="flex flex-col">
        {rows.map(([a, b]) => (
          <li key={a} className="flex items-baseline justify-center gap-3 px-[18px] py-[3px]">
            <span className="text-[25px] font-bold">{a}</span>
            <span className={`text-[25px] font-extrabold ${pink ? "text-[#F2C6DE]" : ""}`}>{b}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

// Basi di italiano 5 · La lavagna dei modi finiti e indefiniti (mockup studia/32-Basi-5-Modi)
export default function Page() {
  return (
    <BoardScreen
      header={<StudyHeader back={R.basics} step={2} />}
      next={R.whatVideo}
      board={
        <Board label="La lavagna: modi finiti e indefiniti">
          <p className="text-[38px] font-extrabold">{T.title}</p>
          <Rows label={T.finite.label} rows={T.finite.rows} pink />
          <BoardLine />
          <Rows label={T.infinite.label} rows={T.infinite.rows} pink={false} />
        </Board>
      }
    />
  );
}
