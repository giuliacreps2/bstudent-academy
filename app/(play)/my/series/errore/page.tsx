import { AnswerField, WhyCard, WrittenCard } from "@/components/flow/Correction";
import { AiNotice, FlowHeader, FlowScreen, FlowTitle, PrimaryAction } from "@/components/flow/Flow";
import { ERROR as E, SERIES_ROUTES as R, TRANSLATE as T } from "@/lib/mvp/serie";

// Serie 4 · Primo errore (mockup serie/06-Serie-4-Errore): il punto preciso, il perché, poi riprova
export default function SeriesErrorPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.invite }} step={{ label: T.step, value: 2, max: 5 }} aa />}
      footer={<PrimaryAction href={R.fork}>{E.cta}</PrimaryAction>}
    >
      <FlowTitle size="md" lead={<AiNotice />}>
        {E.title}
      </FlowTitle>
      <WrittenCard written={E.written}>
        <AnswerField id="riprova-tu" label={E.retry} defaultValue={T.draft} />
      </WrittenCard>
      <WhyCard why={E.why} />
    </FlowScreen>
  );
}
