import { FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { QuestionDots } from "@/components/oral-mvp/QuestionDots";
import { TextQuestion } from "@/components/oral-mvp/TextQuestion";
import { ORAL_ROUTES as R, TEXT_QUESTIONS as Q } from "@/lib/mvp/interrogazione";

// Interrogazione 3b · Domanda sul testo: ci pensa (mockup interrogazione/06-Interrogazione-3b-Costrutti)
export default function Page() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<QuestionDots total={Q.total} current={Q.current} back={R.correction} />}
      footer={<PrimaryAction href={R.solution}>{Q.cta}</PrimaryAction>}
    >
      <TextQuestion initialOpen={false} />
    </FlowScreen>
  );
}
