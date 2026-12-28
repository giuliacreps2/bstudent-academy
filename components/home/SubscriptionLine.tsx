import { LINE_CLASS } from "@/components/home/lineStyle";
import { longDayLabel } from "@/lib/dates";

/** La riga piccola della Home: l'abbonamento che scade e non si rinnova. Mai il prezzo: lo vede il genitore */
export function SubscriptionLine({ date }: { date: string }) {
  const [, ...day] = longDayLabel(date).split(" ");
  return (
    <p className={LINE_CLASS}>
      <span>L&apos;abbonamento scade: {day.join(" ")}. Ricordalo a casa.</span>
    </p>
  );
}
