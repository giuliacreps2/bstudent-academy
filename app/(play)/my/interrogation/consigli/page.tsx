import Link from "next/link";
import { DarkCard, FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { Button } from "@/components/journal/Button";
import { Prof } from "@/components/journal/Prof";
import { Washi } from "@/components/journal/Washi";
import { ORAL_ROUTES as R, TIPS as T } from "@/lib/mvp/interrogazione";

// Interrogazione 6d · I consigli, poi gli argomenti (mockup interrogazione/19-Interrogazione-6c-Studia)
export default function OralTipsPage() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.notice }} eyebrow={T.eyebrow} aa />}
      footer={<PrimaryAction href={R.diary}>{T.cta}</PrimaryAction>}
    >
      <section aria-labelledby="consigli" className="j-on-paper flex flex-col gap-4 rounded-[28px] bg-j-postit px-[22px] pb-[22px] pt-[26px] text-j-ink">
        <h1 id="consigli" className="text-[18px] font-extrabold">
          {T.title}
        </h1>
        <ol className="flex flex-col gap-2.5">
          {T.tips.map((t, i) => (
            <li key={t} className="flex gap-2.5 text-[22px] font-bold leading-snug">
              <span className="w-5 shrink-0 font-extrabold">{i + 1}</span>
              {t}
            </li>
          ))}
        </ol>
      </section>
      {/* TODO (DOMANDE.md): il video vero; per ora riporta qui */}
      <Link
        href={R.tips}
        aria-label={`Guarda il video: ${T.video.title.toLowerCase()}, ${T.video.meta}`}
        className="relative mt-2 block rotate-[-1deg] rounded-[6px_6px_22px_6px] bg-j-note-solid px-3.5 pb-[18px] pt-3.5 text-white no-underline shadow-j-paper"
      >
        <Washi className="left-1/2 -top-3 z-10 -translate-x-1/2" />
        <div className="relative flex h-[190px] items-center overflow-hidden rounded-[4px] bg-[#F0B4D0]">
          <span aria-hidden="true" className="absolute left-5 top-6 text-[84px] leading-none">
            💬
          </span>
          <Prof size={140} className="absolute bottom-0 right-4" />
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#fff] text-[22px] text-j-night">
            ▶
          </span>
        </div>
        <p className="px-1 pt-3.5 text-[22px] font-extrabold">{T.video.title}</p>
        <p className="px-1 pt-1 text-[16px] text-j-muted-soft">{T.video.meta}</p>
      </Link>
      <DarkCard as="section" labelledBy="argomenti" className="flex flex-col gap-3.5 rounded-[22px] px-[22px] py-5">
        <h2 id="argomenti" className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-muted-soft">
          {T.topicsLabel}
        </h2>
        <ul className="flex flex-col gap-3">
          {T.topics.map((t) => (
            <li key={t} className="flex items-center justify-between gap-3">
              <p className="text-[17px] font-bold">{t}</p>
              <Button href={R.study} className="min-h-11 bg-[#F0B4D0] px-[18px] text-[16px] text-j-ink hover:bg-[#f5c6dc]" aria-label={`Studia: ${t}`}>
                {T.study}
              </Button>
            </li>
          ))}
        </ul>
      </DarkCard>
    </FlowScreen>
  );
}
