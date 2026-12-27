import { CopyLink } from "@/components/parent-mvp/Interactive";
import { Brand, PButton, PScreen, PTitle, SofiaFace } from "@/components/parent-mvp/Parent";
import { INVITE as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Prima volta 3 · Ora invita Sofia (mockup genitore/28-GenB-B5-Invita).
// TODO (backend): il messaggio WhatsApp con il link vero. Per ora «Manda con WhatsApp» va alla sua pagina, come nel mockup.
export default function ParentInvitePage() {
  return (
    <PScreen
      bg="#BDEBD3"
      footer={
        <>
          <PButton href={R.firstDays}>{T.whatsapp}</PButton>
          <CopyLink label={T.copy} />
        </>
      }
    >
      <div className="px-5 pt-7">
        <Brand />
      </div>
      <div className="px-5 pt-6">
        <PTitle size={36}>{T.title}</PTitle>
      </div>
      <div className="flex flex-1 items-center px-5 py-6">
        <div className="flex w-full -rotate-2 flex-col items-center gap-3.5 rounded-[28px] bg-white px-6 pb-7 pt-[30px] shadow-[0_18px_36px_rgba(23,17,45,.14)]">
          <div className="flex size-[190px] items-end justify-center overflow-hidden rounded-full bg-[#BDEBD3]">
            <SofiaFace size={150} bg="#BDEBD3" />
          </div>
          <p className="text-center text-[26px] font-extrabold leading-tight">{T.card}</p>
          <p className="text-center text-[17px] text-[#5A5070]">{T.text}</p>
        </div>
      </div>
    </PScreen>
  );
}
