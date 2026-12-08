import { BoxLabel } from "@/components/study/StudyBreadcrumb";
import { RichText } from "@/components/study/RichText";
import type { VersionContext } from "@/types/study";

/**
 * Contesto prima di tradurre (wireframe Ripasso04): a sinistra il video del contesto, o la scena con il
 * personaggio se il video non c'è; a destra dove siamo, chi contro chi, nomi propri e scelte sul vocabolario.
 * TODO: video «realistico» sul mondo antico e immagine della scena quando ci sono.
 */
export function VersionContextView({ context, action }: { context: VersionContext; action: React.ReactNode }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <div className="flex aspect-[4/3] w-full items-center justify-center rounded-paper border-2 border-dashed border-on-scene/40 bg-paper/10 p-8 text-center text-lg text-on-scene-muted">
          <p>
            <RichText text={context.scene} />
          </p>
        </div>
        <p className="text-base text-on-scene-muted">{context.sceneCaption}</p>
      </div>

      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-3">
          <h1 className="font-display text-[40px] font-extrabold leading-[48px] text-on-scene">Prima di tradurre: dove siamo?</h1>
          <p className="text-lg leading-8 text-on-scene-muted">{context.intro}</p>
        </header>

        <section aria-labelledby="chi-contro-chi" className="bs-paper flex flex-col gap-3 rounded-paper-lg p-6">
          <BoxLabel id="chi-contro-chi">Chi contro chi</BoxLabel>
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-lg">
            <strong>{context.sideA}</strong>
            <span className="text-ink-muted">contro</span>
            <strong>{context.sideB}</strong>
          </p>
        </section>

        <section aria-labelledby="nomi-propri" className="bs-paper flex flex-col gap-3 rounded-paper-lg p-6">
          <BoxLabel id="nomi-propri">Nomi propri da riconoscere</BoxLabel>
          <ul className="flex flex-wrap gap-3">
            {context.properNames.map((name) => (
              <li key={name} className="rounded-full border-2 border-control px-4 py-1.5 text-base">
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="vocabolario" className="bs-paper flex flex-col gap-3 rounded-paper-lg p-6">
          <BoxLabel id="vocabolario">Sul vocabolario scegli così</BoxLabel>
          <p className="text-lg leading-8">
            <RichText text={context.vocabulary} />
          </p>
        </section>

        <div className="pt-4">{action}</div>
      </div>
    </div>
  );
}
