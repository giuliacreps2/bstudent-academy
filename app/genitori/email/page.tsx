import Link from "next/link";
import { PButton, PScreen, SofiaFace } from "@/components/parent-mvp/Parent";
import { EMAIL as T, PARENT_ROUTES as R } from "@/lib/mvp/genitore";

// Parte Sofia 2 · L'email che arriva al genitore (mockup genitore/22-GenB-A2-Email). Qui come pagina, per vederla.
export default function ParentEmailPage() {
  return (
    <PScreen>
      <div className="flex flex-col gap-[18px] px-5 pb-5 pt-8">
        <h1 className="text-[24px] font-extrabold leading-tight">{T.subject}</h1>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-[#3A2066] text-[20px] font-extrabold text-white">
            B
          </span>
          <div className="flex flex-1 flex-col gap-px">
            <p className="text-[17px] font-extrabold">{T.from}</p>
            <p className="text-[15px] text-[#5A5070]">{T.to}</p>
          </div>
          <p className="text-[15px] text-[#5A5070]">{T.when}</p>
        </div>
      </div>
      <div className="mx-5 overflow-hidden rounded-[28px] border-2 border-[#DCCDF2]">
        <div className="relative h-[250px] overflow-hidden bg-[#DCCDF2]">
          <SofiaFace size={300} className="absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
        </div>
        <div className="flex flex-col gap-3.5 bg-white px-[22px] pb-[26px] pt-6">
          <h2 className="text-[24px] font-extrabold leading-tight">{T.title}</h2>
          <p className="text-[17px] leading-snug text-[#5A5070]">{T.text}</p>
          <PButton href={R.sofia}>{T.cta}</PButton>
        </div>
      </div>
      <p className="px-5 pt-[22px] text-center text-[16px] text-[#5A5070]">
        {T.have}{" "}
        <Link href={R.signIn} className="font-bold text-[#3A2066]">
          {T.manage}
        </Link>
      </p>
      <p className="px-5 pt-2.5 text-center text-[15px] text-[#5A5070]">{T.ignore}</p>
    </PScreen>
  );
}
