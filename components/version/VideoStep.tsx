"use client";

import type { ReactNode } from "react";
import { COLS_4_2, FlowScreen, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { VideoPlayer, usePlayback } from "@/components/flow/VideoPlayer";

/* =====================================================================
   Schermata con un video: il video a sinistra e una card a destra; sul telefono una cosa sotto l'altra.
   Prima del play c'è solo «Salta»: la cosa da toccare è il video. Dopo compare «Avanti».
   Oggi non è in nessuna pagina, solo nella vetrina /draft/mvp.
   ===================================================================== */

export function VideoStep({
  header,
  title,
  lead,
  video,
  aside,
  cover,
  scene,
  next,
  cta,
  skip,
}: {
  header: ReactNode;
  title: string;
  lead: string;
  video: { title: string; seconds: number };
  aside?: ReactNode;
  cover: ReactNode;
  scene: ReactNode;
  next: string;
  cta: string;
  skip: string;
}) {
  const playback = usePlayback(video.seconds);
  return (
    <FlowScreen
      header={header}
      title={title}
      lead={lead}
      actions={
        playback.started ? (
          <PrimaryAction href={next} arrow>
            {cta}
          </PrimaryAction>
        ) : (
          <TertiaryAction href={next}>{skip}</TertiaryAction>
        )
      }
    >
      <div className={COLS_4_2}>
        <VideoPlayer title={video.title} playback={playback} cover={cover} scene={scene} />
        {aside}
      </div>
    </FlowScreen>
  );
}
