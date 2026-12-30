import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { TertiaryAction } from "@/components/flow/Flow";
import { PAUSE } from "@/lib/mvp/versionFlow";

/** Il foglio, che in pausa si spegne e non si tocca. L'avviso ci sta sopra e resta in vista anche se la pagina è lunga */
export function PausedSheet({ paused, onResume, children }: { paused: boolean; onResume: () => void; children: ReactNode }) {
  return (
    <div className="relative">
      {paused && (
        <div className="absolute inset-0 z-[5]">
          <div className="sticky top-[126px] mx-auto w-fit max-w-full px-3 pt-10 lg:top-[85px]">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1 rounded-j-note bg-j-note-solid px-6 py-4 shadow-j-paper">
              <div role="status">
                <p className="text-[22px] font-extrabold leading-tight">{PAUSE.title}</p>
                <p className="mt-1 flex items-center gap-2 text-[17px] text-j-on-night-muted">
                  <Check aria-hidden="true" size={18} strokeWidth={3} className="shrink-0 text-j-greek" />
                  {PAUSE.saved}
                </p>
              </div>
              <TertiaryAction onClick={onResume}>{PAUSE.cta}</TertiaryAction>
            </div>
          </div>
        </div>
      )}
      <div inert={paused} className={`transition-opacity motion-reduce:transition-none ${paused ? "opacity-35" : ""}`}>
        {children}
      </div>
    </div>
  );
}
