import Link from "next/link";
import { FlowHeader, FlowScreen, FlowTitle, PrimaryAction } from "@/components/flow/Flow";
import { GoalPicker } from "@/components/version-mvp/GoalPicker";
import { GOAL, VERSION, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 1 · Obiettivo (mockup versione/01-Main)
export default function VersionGoalPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={VERSION.eyebrow} />}
      footer={
        <>
          <PrimaryAction href={R.before}>{GOAL.cta}</PrimaryAction>
          <p className="flex items-center gap-1.5 text-[16px] text-j-muted-soft">
            {GOAL.mode}
            {/* TODO (DOMANDE.md): «Cambia» nel mockup non porta da nessuna parte; per ora riapre il quiz */}
            <Link href={R.quiz} className="inline-flex min-h-11 items-center px-2 font-bold text-j-tertiary underline underline-offset-4 hover:text-white">
              {GOAL.change}
            </Link>
          </p>
        </>
      }
    >
      <FlowTitle>{GOAL.title}</FlowTitle>
      <GoalPicker />
    </FlowScreen>
  );
}
