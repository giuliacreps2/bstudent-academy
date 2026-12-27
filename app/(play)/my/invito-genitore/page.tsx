import { FlowHeader, FlowScreen, FlowTitle, PrimaryAction } from "@/components/flow/Flow";
import { PARENT_EMAIL, PARENT_ROUTES as R, STUDENT_INVITE as T } from "@/lib/mvp/genitore";

// Parte Sofia 1 · Invita un genitore (mockup genitore/21-GenB-A1-Invito).
// TODO (DOMANDE.md): da dove ci arriva Sofia e dove porta «←»: per ora alla Home. L'invito vero è del backend.
export default function StudentInviteParentPage() {
  return (
    <FlowScreen
      gap="gap-7"
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: "/my" }} />}
      footer={<PrimaryAction href={R.studentWaiting}>{T.cta}</PrimaryAction>}
    >
      <FlowTitle lead={T.lead}>{T.title}</FlowTitle>
      <div className="flex flex-col gap-2">
        <label htmlFor="ge" className="text-[15px] font-bold">
          {T.label}
        </label>
        <input
          id="ge"
          type="email"
          defaultValue={PARENT_EMAIL}
          autoComplete="off"
          className="h-[52px] w-full rounded-[16px] border-2 border-[#A9B3E0] bg-[#2A2440] px-4 text-[17px] text-white outline-none focus-visible:border-white"
        />
      </div>
    </FlowScreen>
  );
}
