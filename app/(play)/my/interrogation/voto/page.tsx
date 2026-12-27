import { FlowHeader } from "@/components/flow/Flow";
import { GradePicker } from "@/components/oral-mvp/GradePicker";
import { GRADE, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

// Interrogazione 6b · Il voto che si dà (mockup interrogazione/17-Interrogazione-6b-Voto)
export default function OralGradePage() {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-[560px] flex-col gap-5">
      <FlowHeader lead={{ kind: "back", label: "Indietro", href: R.report }} eyebrow={GRADE.eyebrow} />
      <h1 className="text-[34px] font-extrabold leading-tight">{GRADE.title}</h1>
      <GradePicker />
    </div>
  );
}
