import Link from "next/link";
import { FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { PARENT_EMAIL, PARENT_ROUTES as R, STUDENT_WAITING as T } from "@/lib/mvp/genitore";

// Parte Sofia 3 · Invito mandato, in attesa (mockup genitore/23-GenB-A3-Attesa). «Rimanda l'invito»: TODO backend.
export default function StudentInviteSentPage() {
  return (
    <FlowScreen
      footer={
        <>
          <PrimaryAction href={R.series}>{T.cta}</PrimaryAction>
          <TertiaryAction>{T.resend}</TertiaryAction>
        </>
      }
    >
      <div className="flex flex-1 flex-col gap-5">
        <div className="flex flex-1 flex-col items-center justify-center gap-[18px] text-center">
          <p aria-hidden="true" className="text-[112px] leading-none">
            {T.emoji}
          </p>
          <h1 className="text-[36px] font-extrabold leading-tight">{T.title}</h1>
          <p className="text-[18px] leading-snug text-j-muted-soft">{T.text}</p>
        </div>
        <div className="flex items-center gap-3 rounded-[22px] bg-[#2A2440] px-5 py-3.5">
          <div className="flex flex-1 flex-col">
            <p className="text-[16px] font-bold">{PARENT_EMAIL}</p>
            <p className="text-[15px] text-j-muted-soft">{T.status}</p>
          </div>
          <Link href={R.studentInvite} className="inline-flex min-h-11 items-center px-2 text-[16px] font-bold text-[#A9B3E0] underline underline-offset-4">
            {T.change}
          </Link>
        </div>
      </div>
    </FlowScreen>
  );
}
