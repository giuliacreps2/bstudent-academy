import { DarkCard, FlowScreen, TertiaryAction } from "@/components/flow/Flow";
import { AnswerLink, StudyHeader } from "@/components/study-mvp/Study";
import { BASICS, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Basi di italiano 1 · La domanda, prima del video (mockup studia/28-Basi-1-Domanda).
// Giusto: si va al video. Sbagliato o «non lo so»: la lavagna del passivo (DECISIONI: se sbaglia, la lavagna).
export default function Page() {
  const Q = BASICS.first;
  return (
    <FlowScreen header={<StudyHeader back={R.words} step={2} />} footer={
        <>
          <ul aria-label="Le risposte" className="flex w-full flex-col gap-2.5">
            <li>
              <AnswerLink href={R.basicsPassive}>{Q.wrong}</AnswerLink>
            </li>
            <li>
              <AnswerLink href={R.whatVideo}>{Q.right}</AnswerLink>
            </li>
          </ul>
          <TertiaryAction href={R.basicsPassive}>{Q.unsure}</TertiaryAction>
        </>
      }>
      <div className="flex flex-col gap-1.5">
        <p className="text-[16px] font-bold text-j-muted-soft">{BASICS.eyebrow}</p>
        <h1 className="text-[36px] font-extrabold leading-tight">{Q.title}</h1>
      </div>
      <DarkCard className="rounded-[28px] px-[22px] py-[26px]">
        <p className="text-[26px] font-bold leading-snug">{Q.sentence}</p>
      </DarkCard>
    </FlowScreen>
  );
}
