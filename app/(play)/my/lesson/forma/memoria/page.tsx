import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { VoiceCircle } from "@/components/flow/VoiceCircle";
import { Board, BoardLabel, BoardLine, PartTabs, StudyHeader } from "@/components/study-mvp/Study";
import { FORM_BOARD, FORM_MEMORY as T, LESSON_ROUTES as R, REWATCH_BOARD, SAID } from "@/lib/mvp/studia";

// Studia nuova 4c · Come si forma: la dice senza guardare (mockup studia/09-Lezione-4b-Memoria)
export default function Page() {
  return (
    <FlowScreen
      header={<StudyHeader back={R.formBoard} step={2} />}
      footer={
        <>
          <PrimaryAction href={R.translateVideo}>{SAID}</PrimaryAction>
          <TertiaryAction href={R.formBoard}>{REWATCH_BOARD}</TertiaryAction>
        </>
      }
    >
      <PartTabs current={1} done={1} />
      <h1 className="text-[30px] font-extrabold leading-tight">{T.title}</h1>
      <Board label="La lavagna con la formula nascosta" tight>
        <span className="sr-only">La formula è nascosta: dilla tu.</span>
        <span aria-hidden="true" className="h-[30px] rounded-[10px] bg-white/20" style={{ width: T.blanks[0] }} />
        <span aria-hidden="true" className="flex items-center gap-2 text-[34px] font-extrabold">
          + <span className="h-[30px] rounded-[10px] bg-white/20" style={{ width: T.blanks[1] }} />
        </span>
        <span aria-hidden="true" className="h-[30px] rounded-[10px] bg-white/20" style={{ width: T.blanks[2] }} />
        <BoardLine />
        <BoardLabel>{FORM_BOARD.example}</BoardLabel>
        <p className="text-[23px] font-bold">{FORM_BOARD.latin}</p>
      </Board>
      <VoiceCircle mode="speak" label={T.voice} />
    </FlowScreen>
  );
}
