import { Cream, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { StudyHeader } from "@/components/study-mvp/Study";
import { LESSON_ROUTES as R, PRO_CASE as T } from "@/lib/mvp/studia";

// Studia nuova 9 · Livello pro: un caso alla volta (mockup studia/19-Lezione-8-Particolarita).
// Il mockup ha solo il caso 1 di 3: «La prossima» porta all'ultimo esercizio, come nel mockup (DOMANDE.md).
export default function Page() {
  return (
    <FlowScreen
      header={<StudyHeader back={R.pro} step={4} />}
      footer={
        <>
          <PrimaryAction href={R.exercise}>{T.cta}</PrimaryAction>
          <TertiaryAction href={R.exercise}>{T.later}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-col gap-1.5">
        <p className="text-[16px] font-bold text-j-muted-soft">{T.count}</p>
        <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
      </div>
      <Cream className="flex flex-col gap-3 px-6 pb-7 pt-[26px]">
        <p className="text-[27px] font-extrabold leading-snug">
          <b className="rounded-[6px] bg-[#F8E4EE] px-1 [box-decoration-break:clone]">{T.latin}</b>
          {T.rest}
        </p>
        <p className="text-[18px] leading-snug text-j-ink-muted">{T.meaning}</p>
      </Cream>
      <p className="text-[19px] leading-snug">{T.text}</p>
    </FlowScreen>
  );
}
