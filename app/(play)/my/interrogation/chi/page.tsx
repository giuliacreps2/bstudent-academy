import Link from "next/link";
import { FlowHeader, FlowScreen } from "@/components/flow/Flow";
import { Prof } from "@/components/journal/Prof";
import { ORAL_ROUTES as R, WHO as T } from "@/lib/mvp/interrogazione";

// Interrogazione 5a · Solo se non l'ha ancora scelto (mockup interrogazione/11-Interrogazione-5a-Chi)
export default function OralWhoPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.aloud }} eyebrow={T.eyebrow} />}
      footer={<p className="text-[16px] text-j-muted-soft">{T.note}</p>}
    >
      <h1 className="text-[34px] font-extrabold leading-tight">{T.title}</h1>
      <ul className="grid grid-cols-2 gap-3.5">
        {T.options.map((o, i) => (
          <li key={o}>
            {/* TODO (DOMANDE.md): la scelta va salvata (Impostazioni, flusso 12) */}
            <Link
              href={R.ready}
              className="flex flex-col items-center gap-3.5 rounded-[28px] bg-j-note-solid px-2.5 pb-6 pt-[26px] text-[21px] font-extrabold text-white no-underline hover:outline hover:outline-2 hover:outline-white/50"
            >
              <Prof who={i === 0 ? "prof" : "prof-m"} size={110} />
              {o}
            </Link>
          </li>
        ))}
      </ul>
    </FlowScreen>
  );
}
