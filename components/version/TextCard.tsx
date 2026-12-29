import { LINE, LINE_LABEL, LINE_NUMBER, LinedSheet } from "@/components/flow/LinedSheet";
import { SENTENCES, VERSION } from "@/lib/mvp/versionFlow";

/** Il testo latino da rileggere, accanto alla traduzione (solo da computer) */
export function TextCard({ className = "" }: { className?: string }) {
  return (
    <LinedSheet className={className}>
      <p className={`${LINE_LABEL} pl-[52px]`}>{VERSION.work}</p>
      <ol className="flex flex-col gap-10">
        {SENTENCES.map((s) => (
          <li key={s.n} className="mb-0! flex pr-5">
            <span className={LINE_NUMBER}>{s.n}</span>
            <p lang="la" className={`${LINE} min-w-0 flex-1 pl-3 font-semibold`}>
              {s.latin}
            </p>
          </li>
        ))}
      </ol>
    </LinedSheet>
  );
}
