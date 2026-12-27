import { PBack, PButton, PScreen } from "@/components/parent-mvp/Parent";
import { PARENT_ROUTES as R, TRIAL as T } from "@/lib/mvp/genitore";

// Genitore 5 · La prova gratis (mockup genitore/05-GenB-2-Prezzo)
export default function ParentTrialPage() {
  return (
    <PScreen footer={<PButton href={R.plan}>{T.cta}</PButton>}>
      <div className="rounded-b-[44px] bg-[#F7E9A9] px-5 py-7">
        <PBack href={R.what} bg="rgba(255,255,255,.6)" />
        <h1 className="pt-2">
          <span className="block text-[118px] font-extrabold leading-[0.95] tracking-[-0.03em]">{T.big}</span>
          <span className="block text-[34px] font-extrabold">{T.sub}</span>
        </h1>
      </div>
      <div className="flex flex-col gap-[18px] px-5 pt-14">
        <h2 className="text-[23px] font-extrabold leading-tight">{T.title}</h2>
        <ol>
          {T.steps.map((s, i) => (
            <li key={s.date} className="flex gap-3.5">
              <div aria-hidden="true" className="flex flex-col items-center">
                <span className={`size-5 shrink-0 rounded-full border-4 border-[#3A2066] ${i === 0 ? "bg-[#3A2066]" : "bg-white"}`} />
                {i < T.steps.length - 1 && <span className="w-1 flex-1 rounded-[9px] bg-[#CDBDE6]" />}
              </div>
              <div className={`flex flex-col gap-px ${i < T.steps.length - 1 ? "pb-4" : ""}`}>
                <p className="text-[15px] font-extrabold text-[#3A2066]">{s.date}</p>
                <p className="text-[18px] font-extrabold">{s.title}</p>
                <p className="text-[16px] leading-snug text-[#5A5070]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </PScreen>
  );
}
