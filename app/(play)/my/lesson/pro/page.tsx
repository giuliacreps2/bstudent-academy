import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, PRO as T } from "@/lib/mvp/studia";

// Studia nuova 8 · Non è finita qui: c'è il livello pro (mockup studia/18-Lezione-5c-Pro)
export default function Page() {
  return (
    <FlowScreen
      header={<StudyHeader back={R.repeatVoice} step={3} />}
      footer={
        <>
          <PrimaryAction href={R.proCases}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.exercise}>{T.later}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
        <p aria-hidden="true" className="rotate-[-4deg] rounded-[28px] border-[6px] border-[#fff] bg-[#F0B4D0] px-[34px] pb-6 pt-[22px] text-[64px] font-extrabold leading-none text-j-ink">
          {T.badge}
        </p>
        <h1 className="pt-3 text-[42px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[20px] leading-snug">{T.text}</p>
      </div>
    </FlowScreen>
  );
}
