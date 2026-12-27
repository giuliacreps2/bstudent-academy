import Link from "next/link";
import { FlowHeader, FlowScreen, TertiaryAction } from "@/components/flow/Flow";
import { METHOD, ORAL_ROUTES as R } from "@/lib/mvp/interrogazione";

// Interrogazione 1 · Come interroga (mockup interrogazione/01-Interrogazione-1-Metodo)
export default function OralMethodPage() {
  return (
    <FlowScreen
      header={<FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: R.home }} eyebrow={METHOD.eyebrow} />}
      footer={<TertiaryAction href={R.photo}>{METHOD.unsure}</TertiaryAction>}
    >
      <h1 className="text-[34px] font-extrabold leading-tight">{METHOD.title}</h1>
      <ul className="flex flex-col gap-4">
        {METHOD.options.map((o) => (
          <li key={o.title}>
            <Link
              href={R[o.to]}
              className="flex items-center gap-4 rounded-[22px] border-2 border-j-note-solid bg-j-note-solid p-5 text-white no-underline hover:border-white/50"
            >
              <span aria-hidden="true" className="text-[34px] leading-none">
                {o.emoji}
              </span>
              <span className="flex flex-col gap-1">
                <b className="text-[19px] font-extrabold leading-snug">{o.title}</b>
                <span className="text-[15px] leading-snug text-j-muted-soft">{o.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </FlowScreen>
  );
}
