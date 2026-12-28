import { Lock } from "lucide-react";

export const LOCKED_TEXT = "Si apre con la prova";

/** Al posto di un bottone chiuso: grigio, non si tocca. Va sulla notte e sulla carta */
export function LockedPill() {
  return (
    <p className="inline-flex min-h-12 items-center justify-center gap-2 rounded-j-pill bg-[#cbc8d1] px-5 text-[15px] font-bold text-[#45414f]">
      <Lock aria-hidden="true" size={16} strokeWidth={2.5} /> {LOCKED_TEXT}
    </p>
  );
}
