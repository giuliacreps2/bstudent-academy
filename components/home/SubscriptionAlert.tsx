import { TriangleAlert } from "lucide-react";
import { onDate } from "@/lib/homeTop";

/** L'abbonamento scade e non si rinnova: si vede da 7 giorni prima (lib/homeTop). Mai il prezzo: lo vede il genitore */
export function SubscriptionAlert({ date }: { date: string }) {
  return (
    <p className="flex items-center gap-3 rounded-j-control bg-[#ffb057] px-4 py-3.5 text-[16px] font-bold leading-snug text-j-ink">
      <TriangleAlert aria-hidden="true" size={24} strokeWidth={2.25} className="shrink-0" />
      <span>L&apos;abbonamento scade {onDate(date)}. Ricordalo a casa.</span>
    </p>
  );
}
