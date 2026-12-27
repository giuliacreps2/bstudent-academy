import Link from "next/link";
import { Bustina } from "@/components/journal/Bustina";
import { RoundButton } from "@/components/flow/Flow";
import { DiaryCover } from "@/components/diary-mvp/DiaryCover";
import { COVER_COLORS, DIARY_ROUTES as R, DIARY_STICKERS, NAME, PACKS } from "@/lib/mvp/diario";

// Diario 8 · Le bustine da aprire (mockup diario/07-Diario-8-Bustine); da 1024px diario/09-Diario-Computer.
// Prima le bustine, poi la copertina, le doppie e la prossima bustina.
export default function DiaryPage() {
  const rows = [
    // TODO (DOMANDE.md): le doppie non hanno una schermata loro; nel mockup computer portano a «Cambia gli sticker»
    { ...PACKS.doubles, href: R.edit },
    { ...PACKS.next, href: R.study },
  ];
  return (
    <div className="mx-auto flex max-w-[560px] flex-col gap-6 lg:max-w-none">
      <header className="flex items-center gap-4">
        <span className="lg:hidden">
          <RoundButton kind="back" label="Torna alla Home" href={R.dashboard} />
        </span>
        <h1 className="text-[34px] font-extrabold leading-none lg:text-[40px]">{PACKS.title}</h1>
      </header>
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1fr_456px] lg:items-start lg:gap-12">
        <section aria-labelledby="bustine" className="flex flex-col items-center gap-2 text-center">
          <ul className="flex justify-center py-2 lg:pb-10 lg:pt-6">
            {PACKS.packs.map((p, i) => (
              <li key={p.palette} className={i === 0 ? "z-10 rotate-[-8deg]" : "-ml-6 mt-3 rotate-[7deg]"}>
                <Link href={R.pack} aria-label={p.label} className="block transition-transform hover:-translate-y-1">
                  <Bustina width={150} palette={p.palette} className="lg:hidden" />
                  <Bustina width={210} palette={p.palette} className="hidden lg:block" />
                </Link>
              </li>
            ))}
          </ul>
          <h2 id="bustine" className="text-[30px] font-extrabold leading-tight lg:text-[38px]">
            {PACKS.question}
          </h2>
          <p className="text-[17px] text-j-muted-soft lg:text-[19px]">{PACKS.count}</p>
        </section>
        <div className="flex flex-col gap-5">
          <section aria-labelledby="tuo-diario" className="flex items-center gap-[18px] rounded-[22px] bg-j-note-solid p-4 lg:gap-6 lg:p-6">
            <DiaryCover color={COVER_COLORS[0]} name={NAME} width={114} stickers={DIARY_STICKERS} className="lg:hidden" />
            <DiaryCover color={COVER_COLORS[0]} name={NAME} width={169} stickers={DIARY_STICKERS} className="hidden lg:block" />
            <div className="flex flex-col items-start gap-1">
              <h2 id="tuo-diario" className="text-[20px] font-extrabold">
                {PACKS.diary.title}
              </h2>
              <p className="text-[16px] text-j-muted-soft">{PACKS.diary.text}</p>
              <Link
                href={R.edit}
                className="mt-2 inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-j-control px-5 text-[16px] font-bold text-white no-underline hover:bg-j-control-hover"
              >
                {PACKS.diary.cta}
              </Link>
            </div>
          </section>
          <ul className="flex flex-col lg:rounded-[22px] lg:bg-j-note-solid lg:px-6 lg:py-3">
            {rows.map((r, i) => (
              <li key={r.label} className={i > 0 ? "border-t border-j-hairline" : ""}>
                <Link href={r.href} className="flex min-h-[52px] items-center gap-3 px-1 py-2 text-white no-underline hover:text-j-muted-soft">
                  <span className="flex-1 text-[17px] font-semibold">{r.label}</span>
                  <span className="text-[16px] text-j-muted-soft">{r.value}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
