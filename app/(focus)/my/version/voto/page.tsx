import { PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { PostIt } from "@/components/journal/PostIt";
import { GradeFlight } from "@/components/version/GradeToNotes";
import { FLOW_ROUTES as R, GRADE, NOTES } from "@/lib/mvp/versionFlow";

// Versione 6 · Il voto da solo, sul post-it giallo. Barra in alto e misure come in /my/version/regola.
// Sotto c'è «Portami in Home»: chi ha finito può andare via; i punti persi li guarda se vuole.
// Una copia del post-it vola in Appunti, nella barra in alto; sotto «su 10» c'è scritto dove ritrovarla.
// Il bottone bianco sta alla stessa altezza di quello di /my/version/griglia: se cambia qualcosa qui sotto, cambia anche là.
// Quanto manca al voto che voleva (GRADE.goal) sta solo nel flusso di Ripassa (Giulia, 30/12/2026)
export default function VersionGradePage() {
  return (
    <div className="flex min-h-[calc(100dvh-5rem)] flex-col items-center gap-6 pt-[56px] md:min-h-[calc(100dvh-5.5rem)] md:justify-center md:pt-[72px]">
      <div className="relative w-full max-w-[340px] max-md:my-auto">
        <PostIt labelledBy="voto" className="@container">
          <h1 id="voto" className="text-[12px] font-extrabold uppercase tracking-[0.1em]">
            {GRADE.label}
          </h1>
          {/* Resta in Akt e dentro il post-it anche con «Aa»: è già enorme */}
          <p className="mb-0! mt-2 text-center font-[family-name:var(--font-akt-loaded)]! text-[min(190px,55cqw)] font-extrabold leading-[0.95]! tracking-[-0.03em]!">
            {GRADE.value}
          </p>
          <p className="mt-2 text-center text-[17px] font-bold text-j-ink-muted">{GRADE.scale}</p>
          <p className="mt-1 text-balance text-center text-[15px] font-light leading-snug">{NOTES.found}</p>
        </PostIt>
        <GradeFlight />
      </div>
      <div className="flex w-full flex-col items-center gap-2 md:mt-6">
        <PrimaryAction href={R.grid} arrow>
          {GRADE.cta}
        </PrimaryAction>
        <TertiaryAction href={R.home}>{GRADE.home}</TertiaryAction>
      </div>
    </div>
  );
}
