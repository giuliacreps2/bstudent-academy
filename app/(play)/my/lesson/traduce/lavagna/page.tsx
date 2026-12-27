import { Board, BoardLabel, BoardLine, BoardScreen, PartTabs, StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, REWATCH_VIDEO, TRANSLATE_BOARD as T } from "@/lib/mvp/studia";

// Studia nuova 5b · Come si traduce: la lavagna (mockup studia/11-Lezione-6b-Lavagna-w3e4). Poi le parole da sapere.
export default function Page() {
  return (
    <BoardScreen
      header={<StudyHeader back={R.translateVideo} step={2} />}
      title={<PartTabs current={2} done={2} />}
      next={R.verbs}
      back={R.translateVideo}
      backLabel={REWATCH_VIDEO}
      board={
        <Board label="La lavagna: come si traduce">
          <p className="text-[24px] font-bold text-[#D5EBE0]">{T.latin}</p>
          <p className="text-[46px] font-extrabold leading-[1.1]">
            {T.main[0]}
            <br />
            {T.main[1]}
          </p>
          <BoardLine />
          <BoardLabel>{T.or}</BoardLabel>
          {T.others.map((o) => (
            <p key={o} className="text-[21px] font-bold">
              {o}
            </p>
          ))}
        </Board>
      }
    />
  );
}
