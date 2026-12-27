import type { CSSProperties, ReactNode } from "react";
import { Brand, DateChip } from "@/components/parent-mvp/Parent";
import { EVENTS, PARENT_ROUTES as R, PRIVACY, SETTINGS_LINK } from "@/lib/mvp/genitore";

/* La pagina del genitore (Genitore 9, 11 e 18 al computer): costanza, cosa sa fare, impegni. Mai voti. */

export function ParentHome({ title, children, aside }: { title: string; children: ReactNode; aside: ReactNode }) {
  return (
    <div className="min-h-dvh bg-white text-[#17112D]">
      <div className="mx-auto flex min-h-dvh w-full max-w-[560px] flex-col gap-5 px-4 pb-7 pt-7 lg:max-w-[1180px] lg:gap-7 lg:px-14 lg:pt-10">
        <Brand chip settings={{ href: R.settings, label: SETTINGS_LINK }} />
        <h1 className="text-[30px] font-extrabold leading-tight lg:text-[40px]">{title}</h1>
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[1.23fr_1fr] lg:gap-7">
          {children}
          <div className="flex flex-col gap-5 lg:[&>*:last-child]:flex-1">{aside}</div>
        </div>
        <p className="mt-auto pt-6 text-[15px] lg:mt-0 lg:pt-0 text-[#5A5070] lg:text-[16px]">{PRIVACY}</p>
      </div>
    </div>
  );
}

export function Constancy({ label, title, text, children }: { label: string; title: string; text: string; children?: ReactNode }) {
  return (
    <section className="flex flex-col gap-1.5 rounded-[22px] bg-[#F7E9A9] p-[22px] text-[#2A2140] lg:justify-center lg:p-8">
      <p className="text-[12px] font-extrabold uppercase tracking-[0.1em]">{label}</p>
      <h2 className="text-[26px] font-extrabold leading-tight lg:text-[32px]">{title}</h2>
      <p className="text-[17px] text-[#5A5070]">{text}</p>
      {children}
    </section>
  );
}

/** Le barre della costanza: alte 20px per giorno (27px al computer) */
export function WeekBars({ weeks, label }: { weeks: readonly { value: number; label: string; now?: boolean }[]; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex items-end gap-2 pt-3 min-[390px]:gap-2.5">
      {weeks.map((w) => (
        <div key={w.label} className="flex flex-1 flex-col items-center gap-1.5 text-center">
          <p className="text-[17px] font-extrabold">{w.value}</p>
          <div
            className={`w-full rounded-[8px] [height:calc(var(--d)*20.3px)] lg:[height:calc(var(--d)*26.5px)] ${w.now ? "bg-[#2A2140]" : "bg-[rgba(58,32,102,.35)]"}`}
            style={{ "--d": w.value } as CSSProperties}
          />
          <p className={`whitespace-nowrap text-[12px] min-[390px]:text-[13px] ${w.now ? "font-bold text-[#2A2140]" : "text-[#5A5070]"}`}>{w.label}</p>
        </div>
      ))}
    </div>
  );
}

export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`flex flex-col gap-4 rounded-[22px] bg-[#F4EFFB] px-5 py-[18px] lg:px-7 lg:py-[26px] ${className}`}>{children}</section>;
}

export function Events({ items, framed = false }: { items: (typeof EVENTS)[keyof Omit<typeof EVENTS, "title">][]; framed?: boolean }) {
  return (
    <section className={`flex flex-col gap-3.5 px-1 pt-1 ${framed ? "lg:rounded-[22px] lg:bg-[#F4EFFB] lg:px-7 lg:py-[26px]" : ""}`}>
      <h2 className="text-[18px] font-extrabold lg:text-[20px]">{EVENTS.title}</h2>
      <ul className="flex flex-col gap-3">
        {items.map((e) => (
          <li key={e.day} className="flex items-center gap-4">
            <DateChip month={e.month} day={e.day} />
            <div className="flex flex-col gap-0.5">
              <p className="text-[17px] font-bold">{e.title}</p>
              <p className="text-[15px] text-[#5A5070]">{e.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
