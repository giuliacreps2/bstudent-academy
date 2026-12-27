import { DarkCard, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { QuestionDots } from "@/components/oral-mvp/QuestionDots";
import { ORAL_ROUTES as R, TEXT_QUESTIONS as Q } from "@/lib/mvp/interrogazione";

// Interrogazione 3d · La soluzione, poi si sblocca la 3 (mockup interrogazione/08-Interrogazione-3d-Confronta).
// Nel mockup ci sono solo le domande 2 e 3: «sblocca la domanda 3» torna alla domanda (DOMANDE.md).
// Dopo l'ultima domanda si va a «A memoria» (TODO: per provarla c'è /my/interrogation/memoria).
export default function OralSolutionPage() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<QuestionDots total={Q.total} current={Q.current} back={R.correction} />}
      footer={
        <>
          <PrimaryAction href={R.question}>{Q.unlock}</PrimaryAction>
          <TertiaryAction href={R.question}>{Q.again}</TertiaryAction>
        </>
      }
    >
      <DarkCard className="flex flex-col gap-2 rounded-[28px] px-[22px] py-6">
        <p className="text-[15px] font-bold text-j-muted-soft">{Q.label}</p>
        <h1 className="text-[29px] font-extrabold leading-tight">{Q.question}</h1>
      </DarkCard>
      <section aria-labelledby="soluzione" className="j-on-paper flex flex-col gap-[18px] rounded-[28px] bg-j-postit px-[22px] pb-[30px] pt-[26px] text-j-ink">
        <h2 id="soluzione" className="text-[16px] font-bold">
          {Q.solution.label}
        </h2>
        <ol className="flex flex-col gap-[18px]">
          {Q.solution.points.map((p, i) => (
            <li key={p} className="flex gap-2.5 text-[24px] leading-snug">
              <span className="w-[22px] shrink-0 font-extrabold">{i + 1}</span>
              <span className="font-bold">{p}</span>
            </li>
          ))}
        </ol>
      </section>
    </FlowScreen>
  );
}
