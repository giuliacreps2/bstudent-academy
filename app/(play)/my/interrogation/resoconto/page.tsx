import { DarkCard, FlowHeader, FlowScreen, PrimaryAction, StepBar } from "@/components/flow/Flow";
import { ORAL_ROUTES as R, REPORT as T } from "@/lib/mvp/interrogazione";

function Row({ title, score, of, note }: { title: string; score: number; of: number; note: string }) {
  return (
    <li className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[18px] font-extrabold">{title}</p>
        <p className="shrink-0 text-[16px] text-j-muted-soft">
          <b className="text-[20px] text-white">{score}</b> su {of}
        </p>
      </div>
      <StepBar value={score} max={of} label={`${title}: ${score} su ${of}`} />
      <p className="text-[16px] leading-snug text-j-muted-soft">{note}</p>
    </li>
  );
}

// Interrogazione 6 · Cosa sapevi e cosa no (mockup interrogazione/16-Interrogazione-6-Resoconto). Non è un voto.
export default function OralReportPage() {
  return (
    <FlowScreen
      gap="gap-[18px]"
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={T.eyebrow} />}
      footer={<PrimaryAction href={R.grade}>{T.cta}</PrimaryAction>}
    >
      <h1 className="text-[32px] font-extrabold leading-tight">{T.title}</h1>
      <DarkCard className="flex flex-col gap-[18px] rounded-[22px] px-[22px] pb-[22px] pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[18px] font-extrabold">{T.known.label}</h2>
          <p className="text-[20px] font-extrabold">{T.known.value}</p>
        </div>
        <ul className="flex flex-col gap-[18px]">
          {T.topics.map((t) => (
            <Row key={t.title} {...t} />
          ))}
        </ul>
        <ul className="border-t border-j-hairline pt-[18px]">
          <Row {...T.time} />
        </ul>
      </DarkCard>
    </FlowScreen>
  );
}
