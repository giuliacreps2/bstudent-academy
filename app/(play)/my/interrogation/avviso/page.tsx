import { FlowHeader, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { GRADE, NOTICE as T, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

// Interrogazione 6c · Dopo che si è dato il voto (mockup interrogazione/18-Interrogazione-6b2-Avviso).
// Il voto arriva da «Che voto ti daresti?» (?voto=6). L'avviso vero va fatto nel backend.
export default async function OralNoticePage({ searchParams }: { searchParams: Promise<{ voto?: string }> }) {
  const { voto } = await searchParams;
  const n = Number(voto);
  const grade = Number.isInteger(n) && n >= GRADE.min && n <= GRADE.max ? n : GRADE.initial;
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.grade }} eyebrow={T.eyebrow(grade)} />}
      footer={
        <>
          <PrimaryAction href={R.tips}>{T.yes}</PrimaryAction>
          <TertiaryAction href={R.tips}>{T.no}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center gap-[22px] text-center">
        <p aria-hidden="true" className="text-[110px] leading-none">
          {T.emoji}
        </p>
        <h1 className="text-[36px] font-extrabold leading-tight">{T.title}</h1>
        <p className="text-[19px] leading-snug text-j-muted-soft">{T.text}</p>
      </div>
    </FlowScreen>
  );
}
