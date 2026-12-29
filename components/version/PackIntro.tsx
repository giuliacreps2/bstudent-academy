"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { Bustina } from "@/components/journal/Bustina";
import { Button } from "@/components/journal/Button";
import { CloseButton, Modal } from "@/components/journal/Modal";
import { hidePackIntro, isPackIntroHidden } from "@/lib/homeAnswers";

/* =====================================================================
   Come si vince una bustina: finestra sopra la versione consigliata, come quelle delle bustine e dello zaino.
   ✕ la chiude e la prossima volta torna; «Ho capito, non mostrarmelo più» la toglie per sempre.
   Testi e bustine di versione-ingresso-flusso-telefono.png, impaginati uguale su telefono e computer.
   ===================================================================== */

const STEPS = ["1 versione", "2 versioni", "3 versioni"];
const noChanges = () => () => {};

/** userId: di chi ricordare la scelta; null nell'anteprima, dove si apre sempre */
export function PackIntro({ userId }: { userId: number | null }) {
  const id = useId();
  const [closed, setClosed] = useState(false);
  // Letto nel browser e non sul server: tornando indietro la pagina arriva dalla memoria e sarebbe vecchia
  const hidden = useSyncExternalStore(noChanges, () => userId !== null && isPackIntroHidden(userId), () => true);
  const close = () => setClosed(true);

  return (
    // h-full e w-full: col testo grande («Aa») le misure dello schermo della finestra comune uscirebbero dal bordo
    <Modal open={!closed && !hidden} onClose={close} labelledBy={id} className="!h-full !w-full">
      <div className="pointer-events-none mx-auto flex min-h-full w-full max-w-[560px] flex-col px-4 pb-8 pt-6">
        <div className="flex justify-end">
          <CloseButton label="Chiudi" onClick={close} />
        </div>
        <div className="pointer-events-auto mx-auto my-auto w-full max-w-[400px] py-4">
          <h2 id={id} className="text-[28px] font-extrabold leading-tight">
            Ogni 3 versioni vinci una bustina
          </h2>
          <p className="mt-3 text-[17px] leading-normal">
            Finisci una versione e la bustina si colora di un pezzo. Alla terza la apri e scopri le figurine che ci sono dentro.
          </p>
          {/* flex-wrap: col testo grande («Aa») le bustine vanno a capo invece di uscire */}
          <ol className="my-12 flex flex-wrap justify-center gap-x-5 gap-y-8">
            {STEPS.map((label, i) => {
              const fill = (i + 1) / STEPS.length;
              return (
                <li key={label} className="flex flex-col items-center gap-2.5">
                  <Bustina
                    width={92}
                    palette="coral"
                    fill={fill}
                    className={fill === 1 ? "drop-shadow-[0_0_18px_rgb(255_122_140/0.8)]" : ""}
                  />
                  <span className="text-[17px] font-bold">{label}</span>
                </li>
              );
            })}
          </ol>
          {/* Come i bottoni degli altri modal (PackModal): misura normale, al centro */}
          <div className="flex justify-center">
            <Button
              onClick={() => {
                if (userId !== null) hidePackIntro(userId);
                close();
              }}
            >
              Ho capito, non mostrarmelo più
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
