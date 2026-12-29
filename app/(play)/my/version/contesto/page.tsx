import { DarkCard, FlowHeader } from "@/components/flow/Flow";
import { DifficultyAndLines } from "@/components/version/VersionCard";
import { CampVideo } from "@/components/version/VideoScenes";
import { VideoStep } from "@/components/version/VideoStep";
import { RECOMMENDED_VERSION } from "@/lib/mvp/version";
import { CONTEXT as C, FLOW_ROUTES as R, VERSION } from "@/lib/mvp/versionFlow";

// Versione 2c · Titolo e contesto (mockup 05): il video è in orizzontale come gli altri
export default function VersionContextPage() {
  return (
    <VideoStep
      header={<FlowHeader lead={{ kind: "back", label: "Indietro", href: R.video }} eyebrow={C.eyebrow} />}
      title={VERSION.title}
      lead={VERSION.source}
      video={{ title: C.videoTitle, seconds: C.seconds }}
      aside={
        // TODO (Giulia): la trascrizione di questo video, quando c'è; per ora la frase della versione consigliata
        <DarkCard as="section" className="flex flex-col gap-2 self-start p-5">
          <h2 className="text-[17px] font-extrabold">{C.videoTitle}</h2>
          <p className="text-[17px] leading-snug text-j-on-night-muted">{RECOMMENDED_VERSION.hook}</p>
          <DifficultyAndLines version={RECOMMENDED_VERSION} className="mt-1 text-[15px]" />
        </DarkCard>
      }
      cover={<CampVideo />}
      scene={<CampVideo />}
      next={R.rule}
      cta={C.cta}
      skip={C.skip}
    />
  );
}
