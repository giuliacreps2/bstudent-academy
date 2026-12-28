"use client";

import { useEffect, useRef, useState } from "react";
import { TipBox } from "@/components/home/TipCard";
import { Button, buttonClass } from "@/components/journal/Button";
import { PostIt } from "@/components/journal/PostIt";
import { Prof } from "@/components/journal/Prof";
import { HOME_LINKS } from "@/lib/home-links";
import { STUDY_CATALOG } from "@/lib/study";
import type { HomeTip } from "@/types/home";

/* =====================================================================
   Primo accesso (flusso 1): il benvenuto di Giulia e una domanda.
   Sì → Ripassa. No → l'ultimo argomento fatto in classe, e da lì Impara.
   Prova non attivata: Impara è chiusa, quindi il «No» porta ai primi episodi di Serie, che si vedono già qui sotto.
   ===================================================================== */

export function FirstAccess({ trialActive, episode }: { trialActive: boolean; episode: HomeTip }) {
  const [noExam, setNoExam] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);

  // Dopo «No» il focus va sulla domanda nuova
  useEffect(() => {
    if (noExam) title.current?.focus();
  }, [noExam]);

  return (
    <>
      <PostIt labelledBy="benvenuto">
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <Prof size={56} />
            <p className="max-w-[60ch] text-[17px] leading-relaxed text-j-ink">
              Ciao, sono Giulia. Questo è il tuo posto per il latino: qui prepariamo le verifiche e capiamo le cose un pezzo alla volta.
              Puoi cominciare da quello che ti serve adesso.
            </p>
          </div>
          <h2
            id="benvenuto"
            ref={title}
            tabIndex={-1}
            className="text-balance text-[24px] font-extrabold leading-tight !outline-none md:text-[28px]"
          >
            {!noExam
              ? "Hai una verifica di latino in arrivo?"
              : trialActive
                ? "Qual è l'ultimo argomento fatto in classe?"
                : "Allora comincia da una storia."}
          </h2>

          {!noExam ? (
            <div className="flex flex-wrap items-center gap-3">
              <Button href={HOME_LINKS.reviewPlan} surface="paper">
                Sì <span aria-hidden="true">→</span>
              </Button>
              <Button surface="paper" variant="tertiary" className="font-semibold" onClick={() => setNoExam(true)}>
                No
              </Button>
            </div>
          ) : trialActive ? (
            // Porta a Impara, su «Che cosa ha ripetuto di più la prof?»
            <form action={HOME_LINKS.lastTopic} className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  name="argomento"
                  required
                  autoComplete="off"
                  list="argomenti"
                  aria-labelledby="benvenuto"
                  placeholder="Es. ablativo assoluto"
                  className="h-12 min-w-0 rounded-j-pill bg-[#fffdf6] px-5 text-[16px] text-j-ink placeholder:text-j-ink-muted sm:flex-1"
                />
                <datalist id="argomenti">
                  {STUDY_CATALOG.map((t) => (
                    <option key={t.slug} value={t.title} />
                  ))}
                </datalist>
                <button type="submit" className={buttonClass({ surface: "paper" })}>
                  Partiamo da qui <span aria-hidden="true">→</span>
                </button>
              </div>
              <Button
                href={HOME_LINKS.search}
                surface="paper"
                variant="tertiary"
                className="-ml-2 self-start font-semibold"
              >
                Non me lo ricordo
              </Button>
            </form>
          ) : (
            <div>
              <Button href={HOME_LINKS.series} surface="paper">
                Guarda il primo episodio <span aria-hidden="true">→</span>
              </Button>
            </div>
          )}
        </div>
      </PostIt>
      {!trialActive && !noExam && <TipBox tips={[episode]} />}
    </>
  );
}
