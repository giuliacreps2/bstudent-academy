import Link from "next/link";
import { EmailReminder } from "@/components/home/EmailReminder";
import { LINE_ACTION, LINE_CLASS } from "@/components/home/lineStyle";
import { longDayLabel } from "@/lib/dates";
import type { HomeLine as Line } from "@/types/home";

/* La riga piccola della Home, insieme a qualsiasi stato. Quale, lo decide pickLine (lib/homeTop): una alla volta. */

const MISSING = {
  school: { text: "Non hai ancora detto che scuola fai.", cta: "Aggiungila", href: "/my/account" },
  avatar: { text: "Non hai ancora scelto l'avatar.", cta: "Sceglilo", href: "/my/character" },
  cover: { text: "Non hai ancora scelto la copertina del diario.", cta: "Sceglila", href: "/my/diary" },
} as const;

export function HomeLine({ line, closeValue }: { line: Line; closeValue: string | null }) {
  if (line.kind === "email") return <EmailReminder closeValue={closeValue} />;
  if (line.kind === "subscription") {
    // Mai il prezzo: lo vede il genitore
    const [, ...date] = longDayLabel(line.date).split(" ");
    return (
      <p className={LINE_CLASS}>
        <span>L&apos;abbonamento scade: {date.join(" ")}. Ricordalo a casa.</span>
      </p>
    );
  }
  const { text, cta, href } = MISSING[line.what];
  return (
    <p className={LINE_CLASS}>
      {text}
      <Link href={href} className={LINE_ACTION}>
        {cta}
      </Link>
    </p>
  );
}
