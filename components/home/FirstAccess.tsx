"use client";

import { useEffect, useRef, useState } from "react";
import { Button, buttonClass } from "@/components/journal/Button";
import { Note } from "@/components/journal/Note";
import { Prof } from "@/components/journal/Prof";
import { HOME_LINKS } from "@/lib/home-links";
import { STUDY_CATALOG } from "@/lib/study";

/* =====================================================================
   Primo accesso (flusso 1): il benvenuto di Giulia e una domanda.
   Sì → Ripassa. No → l'ultimo argomento fatto in classe, e da lì Impara.
   Prova non attivata: Impara è chiusa, quindi il «No» porta ai primi episodi di Serie.
   ===================================================================== */

export function FirstAccess({ trialActive }: { trialActive: boolean }) {
  const [noExam, setNoExam] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);

  // Dopo «No» il focus va sulla domanda nuova
  useEffect(() => {
    if (noExam) title.current?.focus();
  }, [noExam]);

  return (
    <Note labelId="benvenuto" className="flex flex-col gap-5">
      <div className="flex items-start gap-4">
        <Prof size={56} />
        <p className="max-w-[60ch] text-[17px] leading-relaxed text-j-on-night-muted">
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
          <Button href={HOME_LINKS.reviewPlan}>
            Sì <span aria-hidden="true">→</span>
          </Button>
          <Button variant="secondary" className="!bg-j-control hover:!bg-j-control-hover" onClick={() => setNoExam(true)}>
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
              className="h-12 min-w-0 rounded-j-pill bg-j-control px-5 text-[16px] text-j-on-night placeholder:text-j-on-night-muted sm:flex-1"
            />
            <datalist id="argomenti">
              {STUDY_CATALOG.map((t) => (
                <option key={t.slug} value={t.title} />
              ))}
            </datalist>
            <button type="submit" className={buttonClass({})}>
              Partiamo da qui <span aria-hidden="true">→</span>
            </button>
          </div>
          <Button
            href={HOME_LINKS.search}
            variant="tertiary"
            className="-ml-2 self-start font-semibold underline underline-offset-4"
          >
            Non me lo ricordo
          </Button>
        </form>
      ) : (
        <div>
          <Button href={HOME_LINKS.series}>
            Guarda il primo episodio <span aria-hidden="true">→</span>
          </Button>
        </div>
      )}
    </Note>
  );
}
