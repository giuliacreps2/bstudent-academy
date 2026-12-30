"use client";

import { useState } from "react";
import { COLS_4_2, FlowTitle, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { LINE_LABEL, LinedSheet } from "@/components/flow/LinedSheet";
import { Button } from "@/components/journal/Button";
import { PausedSheet } from "@/components/version/PausedSheet";
import { RereadList } from "@/components/version/RereadList";
import { TimeBar } from "@/components/version/TimeBar";
import { TipStories } from "@/components/version/TipStories";
import { SIDE, VersionBar, WITH_SIDE } from "@/components/version/VersionBar";
import { useVersionTime } from "@/components/version/VersionWork";
import { FLOW_ROUTES as R, REREAD, REREAD_TIP, type TipVideo } from "@/lib/mvp/versionFlow";

/* Versione 4 · Rilegge ad alta voce, con la barra di Traduce e 5 minuti.
   C'è solo l'italiano (Giulia, 30/12/2026): col latino accanto sembrava di dover rileggere anche quello.
   Latino e segni si rivedono tornando al foglio di Traduce, con la freccia o col link; intanto il tempo continua.
   Il tondo «Rileggere»: da computer a sinistra come in Traduce, sul telefono fra il titolo e il foglio.
   Sul telefono «Correzione» sta in alto accanto al tempo, dove in Traduce c'è «Ho finito». */

export function RereadScreen() {
  const [paused, setPaused] = useState(false);
  const [tip, setTip] = useState<TipVideo | null>(null);
  const time = <TimeBar {...useVersionTime(paused || tip !== null)} />;
  return (
    <div className={`flex flex-col gap-y-6 pt-[110px] md:grid-rows-[auto_1fr] md:pt-[92px] lg:pt-[64px] ${WITH_SIDE}`}>
      <VersionBar
        backHref={R.translate}
        pause={{ paused, onToggle: () => setPaused(!paused) }}
        search={<div className="hidden w-full lg:block">{time}</div>}
        below={
          <div className="flex items-center gap-4 pb-1.5 lg:hidden">
            <div className="min-w-0 flex-1">{time}</div>
            <Button href={R.correction} aria-label={REREAD.cta} className="shrink-0 md:hidden">
              {REREAD.ctaShort}
            </Button>
          </div>
        }
      />
      <div className="md:col-start-2">
        <FlowTitle lead={REREAD.lead}>{REREAD.title}</FlowTitle>
      </div>
      <aside aria-label="Consigli" className="md:col-start-1 md:row-span-2 md:row-start-1">
        <div className={SIDE}>
          <TipStories tips={[REREAD_TIP]} open={tip} onOpen={setTip} />
        </div>
      </aside>
      <div className="@container min-w-0 md:col-start-2">
        <div className={COLS_4_2}>
          <PausedSheet paused={paused} onResume={() => setPaused(false)}>
            <LinedSheet>
              <p className={`${LINE_LABEL} pl-[52px]`}>{REREAD.label}</p>
              <RereadList />
            </LinedSheet>
          </PausedSheet>
          <div className="flex flex-col gap-6 md:items-start">
            <div>
              <h2 className="text-[17px] font-extrabold">{REREAD.question}</h2>
              <p className="mt-1 text-[17px] leading-snug text-j-on-night-muted">{REREAD.tip}</p>
              <div className="-ml-2 mt-1">
                <TertiaryAction href={R.translate}>{REREAD.back}</TertiaryAction>
              </div>
            </div>
            <div className="max-md:hidden">
              <PrimaryAction href={R.correction} arrow>
                {REREAD.cta}
              </PrimaryAction>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
