import { FlowScreen, RoundButton } from "@/components/flow/Flow";
import { EndPack } from "@/components/study-mvp/Interactive";
import { END as T, LESSON_ROUTES as R } from "@/lib/mvp/studia";

// Studia nuova 11 · Finito: bustina e argomenti collegati (mockup studia/27-Lezione-10-Fine).
// Nel mockup la bustina si strappa anche tirando col dito: qui con un tocco (come nel Diario, DOMANDE.md).
export default function Page() {
  return (
    <FlowScreen
      header={
        <header className="flex items-center gap-3.5">
          <RoundButton kind="close" label="Chiudi" href={R.path} />
          <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-muted-soft">{T.eyebrow}</p>
        </header>
      }
    >
      <EndPack />
    </FlowScreen>
  );
}
