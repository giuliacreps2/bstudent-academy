import { PrimaryAction } from "@/components/flow/Flow";
import { PostIt } from "@/components/journal/PostIt";
import { FLOW_ROUTES as R, RULE } from "@/lib/mvp/versionFlow";

// Versione 2d · La regola: il post-it con lo scotch, l'unico giallo della schermata.
// Scritte grandi come i titoli dei post-it della Home (30/36px).
// Il padding lascia il posto alla barra in alto, come in Home. Sul telefono il bottone sta in basso; da computer sotto il post-it
export default function VersionRulePage() {
  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col items-center gap-6 pt-[56px] md:min-h-[calc(100dvh-5.5rem)] md:justify-center md:pt-[72px]">
      <h1 className="sr-only">{RULE.title}</h1>
      <PostIt as="div" className="@container w-full max-w-[560px] max-md:my-auto">
        <ol className="flex min-h-[290px] flex-col justify-center gap-5 text-[30px] font-extrabold leading-tight @min-[500px]:min-h-[400px] @min-[500px]:gap-7 @min-[500px]:text-[36px]">
          {RULE.steps.map((step, i) => (
            <li key={step} className="flex gap-3">
              <span aria-hidden="true" className="w-[1.2em] shrink-0">
                {i + 1}.
              </span>
              <span className="min-w-0 text-pretty hyphens-auto [overflow-wrap:anywhere]">{step}</span>
            </li>
          ))}
        </ol>
      </PostIt>
      <p className="text-center text-[17px] font-bold">{RULE.session}</p>
      <PrimaryAction href={R.translate} arrow>
        {RULE.cta}
      </PrimaryAction>
    </div>
  );
}
