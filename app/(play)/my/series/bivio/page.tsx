import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { FORK, SERIES_ROUTES as R } from "@/lib/mvp/serie";

// Serie 5 · Secondo errore (mockup serie/07-Serie-5-Bivio): Studia o tra 2 ore
export default function SeriesForkPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Chiudi", href: R.cover }} eyebrow={FORK.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.study}>{FORK.cta}</PrimaryAction>
          {/* TODO (DOMANDE.md): il promemoria tra 2 ore va fatto nel backend */}
          <TertiaryAction href={R.cover}>{FORK.later}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-col gap-3">
        <h1 className="text-[34px] font-extrabold leading-tight">{FORK.title}</h1>
        <p className="text-[18px] leading-snug text-j-muted-soft">{FORK.lead}</p>
      </div>
      <ol className="flex flex-col gap-6 pt-2">
        {FORK.steps.map((s, i) => (
          <li key={s.title} className="flex items-center gap-4">
            <span
              className={`flex size-10 shrink-0 items-center justify-center rounded-full text-[18px] font-extrabold ${
                i === 0 ? "bg-[#F0B4D0] text-j-ink" : "bg-j-control text-j-muted-soft"
              }`}
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-px">
              <p className={`text-[18px] ${i === 0 ? "font-bold" : ""}`}>{s.title}</p>
              <p className="text-[15px] text-j-muted-soft">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </FlowScreen>
  );
}
