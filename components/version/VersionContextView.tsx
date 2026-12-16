import { RichText } from "@/components/study/RichText";
import { LATIN_CLASS } from "@/components/study/RichText";
import { Sheet } from "@/components/journal/Sheet";
import type { StudyVersion } from "@/types/study";

/**
 * Versione · Fotocopia (kit Journal, tavola 04): il brano intero con le frasi numerate, il titolo
 * e il contesto in italiano. Il foglio è sempre chiaro. Si riapre toccando la striscia in alto
 * mentre si traduce. Il contenuto del contesto è quello di prima (Ripasso04).
 * TODO: video «realistico» sul mondo antico e immagine della scena quando ci sono.
 */
export function VersionContextView({ version, action }: { version: StudyVersion; action: React.ReactNode }) {
  const { context } = version;
  return (
    <Sheet variant="photocopy" as="article" labelledBy="fotocopia-titolo" className="flex flex-col gap-8 md:p-10">
      <header className="flex flex-col gap-2">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-latin-ink">Versione · Latino</p>
        <h1 id="fotocopia-titolo" className="text-[30px] font-extrabold leading-tight md:text-[36px]">
          {version.title}
        </h1>
      </header>

      <section aria-labelledby="dove-siamo" className="flex flex-col gap-4 border-l-4 border-j-latin pl-4 md:pl-5">
        <h2 id="dove-siamo" className="text-[18px] font-extrabold">
          Prima di tradurre: dove siamo?
        </h2>
        <p className="text-[17px] leading-7">{context.intro}</p>
        <p className="text-[16px] leading-7 text-j-ink-muted">
          <RichText text={context.scene} />
        </p>
        <dl className="grid gap-3 text-[16px] sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-6">
          <dt className="font-bold">Chi contro chi</dt>
          <dd>
            {context.sideA} <span className="text-j-ink-muted">contro</span> {context.sideB}
          </dd>
          <dt className="font-bold">Nomi propri</dt>
          <dd>{context.properNames.join(" · ")}</dd>
          <dt className="font-bold">Sul vocabolario</dt>
          <dd className="leading-7">
            <RichText text={context.vocabulary} />
          </dd>
        </dl>
      </section>

      <section aria-labelledby="il-brano" className="flex flex-col gap-3">
        <h2 id="il-brano" className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">
          Il brano
        </h2>
        <ol className="flex flex-col gap-2">
          {version.rows.map((row) => (
            <li key={row.n} className="grid grid-cols-[28px_minmax(0,1fr)] gap-2">
              <span className="pt-1 text-[14px] font-extrabold text-j-ink-muted">{row.n}</span>
              <p className={`${LATIN_CLASS} text-[21px] leading-8`} lang="la">
                {row.latin}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div>{action}</div>
    </Sheet>
  );
}
