import { FlowScreen } from "@/components/flow/Flow";
import { DiceRoll } from "@/components/study-mvp/Interactive";
import { StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 10b · Se lascia decidere al dado (mockup studia/21-Lezione-9a-Dado).
// Con ?uscito=1 la schermata dopo il lancio (10c, mockup 22-Lezione-9a-Uscito): «Dall'italiano al latino».
export default async function Page({ searchParams }: { searchParams: Promise<{ uscito?: string }> }) {
  const { uscito } = await searchParams;
  const n = uscito === undefined ? undefined : Math.min(2, Math.max(0, Number(uscito) || 0));
  return (
    <FlowScreen header={<StudyHeader back={R.exercise} step={5} />}>
      <DiceRoll key={n ?? "pronto"} initial={n} />
    </FlowScreen>
  );
}
