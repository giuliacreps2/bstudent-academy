"use client";

import { ArrowLeft, Pause, Play, X } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { AaButton } from "@/components/flow/AaButton";
import { TertiaryAction } from "@/components/flow/Flow";
import { Popup } from "@/components/flow/Popup";
import { Button } from "@/components/journal/Button";
import { BAR_BUTTON, TopBar } from "@/components/navigation/TopBar";
import { FLOW_ROUTES as R, LEAVE, VERSION } from "@/lib/mvp/versionFlow";

/* =====================================================================
   Pezzi comuni di Traduce, Rilegge e Correzione.
   - VersionBar: Esci (chiede conferma) o la freccia indietro, Pausa (dove c'è il tempo) e il titolo del brano a sinistra, «Aa» a destra.
   - WITH_SIDE e SIDE: la colonna a sinistra con i consigli (TipStories). Da 1440px sta nel margine: il foglio è largo come le altre pagine.
     Se lo schermo è basso la colonna scorre da sola. «Aa» ingrandisce la pagina: l'altezza dello schermo si divide per lo zoom.
   ===================================================================== */

export const WITH_SIDE = "md:grid md:grid-cols-[104px_minmax(0,1fr)] md:gap-x-8 min-[1440px]:-mx-[68px] [html[data-reading-size=lg]_&]:mx-0!";
export const SIDE =
  "flex flex-col gap-5 [--bar:127px] [--zoom:1] [scrollbar-width:none] lg:[--bar:104px] md:sticky md:top-(--bar) md:max-h-[calc(100dvh/var(--zoom)-var(--bar))] md:-mx-4 md:overflow-y-auto md:px-4 md:pb-8 [html[data-reading-size=lg]_&]:[--zoom:1.2] [html[data-reading-size=sm]_&]:[--zoom:0.9] *:shrink-0";

export function VersionBar({
  leaving = false,
  onLeaving,
  backHref,
  titleInPage = backHref !== undefined,
  pause,
  search,
  below,
}: {
  /** La finestra «Vuoi davvero lasciare la versione?» è aperta */
  leaving?: boolean;
  /** Con ✕ */
  onLeaving?: (open: boolean) => void;
  /** Al posto di ✕ la freccia, senza conferma */
  backHref?: string;
  /** Il titolo della pagina sta nel contenuto: qui il brano non è un h1 */
  titleInPage?: boolean;
  pause?: { paused: boolean; onToggle: () => void };
  /** Al centro, e nella seconda riga: il tempo o il passo */
  search?: ReactNode;
  below?: ReactNode;
}) {
  const icon = { "aria-hidden": true, size: 22, strokeWidth: 2.25, fill: "currentColor" } as const;
  return (
    <>
      <TopBar
        lead={
          <>
            {backHref ? (
              <Link href={backHref} aria-label="Indietro" className={`${BAR_BUTTON} max-md:-ml-3`}>
                <ArrowLeft aria-hidden="true" size={24} strokeWidth={2.25} />
              </Link>
            ) : (
              <button type="button" aria-label="Esci" aria-haspopup="dialog" onClick={() => onLeaving?.(true)} className={`${BAR_BUTTON} max-md:-ml-3`}>
                <X aria-hidden="true" size={24} strokeWidth={2.25} />
              </button>
            )}
            {pause && (
              <button type="button" aria-label={pause.paused ? "Riprendi" : "Pausa"} onClick={pause.onToggle} className={`${BAR_BUTTON} max-md:-ml-1`}>
                {pause.paused ? <Play {...icon} /> : <Pause {...icon} />}
              </button>
            )}
            {titleInPage ? <p className={TITLE}>{VERSION.title}</p> : <h1 className={TITLE}>{VERSION.title}</h1>}
          </>
        }
        search={search}
        below={below}
      >
        <AaButton tone="bar" />
      </TopBar>
      <Popup open={leaving} onClose={() => onLeaving?.(false)} title={LEAVE.title} close>
        <div className="flex flex-col items-center gap-2">
          <Button onClick={() => onLeaving?.(false)}>{LEAVE.stay}</Button>
          <TertiaryAction href={R.choice}>{LEAVE.go}</TertiaryAction>
        </div>
      </Popup>
    </>
  );
}
const TITLE = "ml-1 line-clamp-2 min-w-0 text-[17px] font-extrabold leading-tight! md:ml-0";
