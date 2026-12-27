import { FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { VideoPlayer } from "@/components/flow/VideoPlayer";
import { METHOD_VIDEO as M, VERSION_ROUTES as R } from "@/lib/mvp/versione";

// Versione 2b · Il video (mockup versione/04-Versione-2b-Video)
export default function VersionVideoPage() {
  return (
    <FlowScreen
      gap="gap-[22px]"
      header={<FlowHeader lead={{ kind: "close", label: "Chiudi il video", href: R.before }} eyebrow={M.eyebrow} aa />}
      footer={<PrimaryAction href={R.context}>Avanti →</PrimaryAction>}
    >
      <VideoPlayer
        emoji={M.emoji}
        title={M.title}
        subtitle={M.subtitle}
        elapsed={M.elapsed}
        total={M.total}
        progress={M.progress}
        transcript={M.transcript}
        big
      />
    </FlowScreen>
  );
}
