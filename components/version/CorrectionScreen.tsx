"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { Rich } from "@/components/flow/Correction";
import { AiNotice, FlowTitle, PrimaryAction, StepBar } from "@/components/flow/Flow";
import { LINE, LINE_LABEL, LINE_NUMBER, LinedSheet } from "@/components/flow/LinedSheet";
import { Button } from "@/components/journal/Button";
import { CloseButton } from "@/components/journal/Modal";
import { resetGradeFlight } from "@/components/version/GradeToNotes";
import { resetPackStep } from "@/components/version/PackStep";
import { VersionBar } from "@/components/version/VersionBar";
import { CORRECTION, CORRECTION_SEEN, ERRORS, FLOW_ROUTES as R, REREAD, SENTENCES } from "@/lib/mvp/versionFlow";

/* Versione 5 · Correzione: la versione intera, corretta (Giulia, 30/12/2026).
   - Gli errori sono segnati sul foglio con un pallino rosso numerato, dal più importante. I pallini sono come notifiche: pieni finché non si aprono.
   - Toccando un errore si apre sotto la sua frase, come gli aiuti di Traduce: la correzione in rosso corsivo e il perché.
     Resta aperto finché non si chiude (✕ o toccandolo di nuovo); si può riaprire. Il latino c'è solo nel perché, in blu.
   - La barra in alto si riempie con gli errori aperti. «Vai al voto» si accende quando sono stati aperti tutti: da computer in basso, sul telefono in alto.
   TODO (backend): oggi il foglio è la traduzione di esempio, perché gli errori sono di esempio. */

const EVERY = ERRORS.map((_, i) => i);

export function CorrectionScreen({ allOpen = false }: { /** Tornando dal voto */ allOpen?: boolean }) {
  const [leaving, setLeaving] = useState(false);
  const [open, setOpen] = useState<number[]>(allOpen ? EVERY : []);
  const [seen, setSeen] = useState<number[]>(allOpen ? EVERY : []);
  const all = seen.length === ERRORS.length;
  const step = `Errori aperti: ${seen.length} di ${ERRORS.length}`;

  // Correzione nuova: il voto deve ancora arrivare in Appunti e la bustina deve ancora colorarsi
  useEffect(() => {
    if (allOpen) return;
    resetGradeFlight();
    resetPackStep();
  }, [allOpen]);

  // Anche col tasto indietro del telefono, dal voto li ritrova aperti
  useEffect(() => {
    if (all) window.history.replaceState(null, "", CORRECTION_SEEN);
  }, [all]);

  function toggle(i: number) {
    setOpen((list) => (list.includes(i) ? list.filter((x) => x !== i) : [...list, i]));
    setSeen((list) => (list.includes(i) ? list : [...list, i]));
  }
  function close(i: number) {
    toggle(i);
    // Il focus torna all'errore nel testo
    document.getElementById(`errore-${i}`)?.focus({ preventScroll: true });
  }

  const progress = (
    <div className="@container">
      {/* Se accanto non c'è posto (telefono con «Aa» grande) resta «1 di 3» */}
      <p className="mb-1.5! text-[15px] font-bold leading-tight!">
        <span className="@max-[150px]:sr-only">Errori aperti: </span>
        {seen.length} di {ERRORS.length}
      </p>
      <StepBar value={seen.length} max={ERRORS.length} label="Errori aperti" />
    </div>
  );

  return (
    <div className="flex flex-col gap-y-6 pt-[110px] md:pt-[92px] lg:pt-[64px]">
      <VersionBar
        titleInPage
        leaving={leaving}
        onLeaving={setLeaving}
        search={<div className="hidden w-full lg:block">{progress}</div>}
        below={
          <div className="flex items-center gap-4 pb-1.5 lg:hidden">
            <div className="min-w-0 flex-1">{progress}</div>
            <div className="shrink-0 md:hidden">
              <GradeButton ready={all} />
            </div>
          </div>
        }
      />
      <FlowTitle
        lead={
          <>
            <p className="mb-1!">{CORRECTION.lead}</p>
            <AiNotice />
          </>
        }
      >
        {CORRECTION.title}
      </FlowTitle>
      <LinedSheet>
        <p className={`${LINE_LABEL} pl-[52px]`}>{REREAD.label}</p>
        <ol className="flex flex-col gap-10">
          {SENTENCES.map((s) => (
            <li key={s.n} className="mb-0! flex pr-2 md:pr-5">
              <span className={LINE_NUMBER}>{s.n}</span>
              <div className="min-w-0 flex-1 pl-3">
                <p className={LINE}>
                  <Sentence n={s.n} text={s.final} open={open} seen={seen} onToggle={toggle} />
                </p>
                {ERRORS.map((e, i) => e.sentence === s.n && open.includes(i) && <Fix key={i} index={i} onClose={() => close(i)} />)}
              </div>
            </li>
          ))}
        </ol>
      </LinedSheet>
      {/* Da computer in basso, sempre in vista, come «Ho finito» in Traduce */}
      <div className="sticky bottom-0 z-10 hidden min-h-[72px] items-center justify-end bg-j-night/85 py-3 backdrop-blur-md md:flex">
        <GradeButton ready={all} arrow />
      </div>
      <p role="status" className="sr-only">
        {step}
      </p>
    </div>
  );
}

/** Spento finché non sono stati aperti tutti gli errori */
function GradeButton({ ready, arrow = false }: { ready: boolean; arrow?: boolean }) {
  if (!ready) return <Button disabled>{CORRECTION.cta}</Button>;
  return (
    <PrimaryAction href={R.grade} arrow={arrow}>
      {CORRECTION.cta}
    </PrimaryAction>
  );
}

const BADGE =
  "inline-flex size-6 items-center justify-center rounded-full border-2 border-j-correction text-[14px] font-extrabold leading-none! tracking-normal! not-italic";

/** La frase con i suoi errori da toccare */
function Sentence({ n, text, open, seen, onToggle }: { n: number; text: string; open: number[]; seen: number[]; onToggle: (i: number) => void }) {
  const found = ERRORS.map((e, i) => ({ i, wrong: e.wrong, at: e.sentence === n ? text.indexOf(e.wrong) : -1 }))
    .filter((e) => e.at >= 0)
    .sort((a, b) => a.at - b.at);
  const last = found.at(-1);
  return (
    <>
      {found.map((e, k) => {
        const from = k === 0 ? 0 : found[k - 1].at + found[k - 1].wrong.length;
        const first = e.wrong.split(" ")[0];
        const onKeyDown = (key: KeyboardEvent) => {
          if (key.key !== "Enter" && key.key !== " ") return;
          key.preventDefault();
          onToggle(e.i);
        };
        return (
          <span key={e.i}>
            {text.slice(from, e.at)}
            {/* Non è un <button>: deve andare a capo con la frase */}
            <span
              id={`errore-${e.i}`}
              role="button"
              tabIndex={0}
              aria-expanded={open.includes(e.i)}
              onClick={() => onToggle(e.i)}
              onKeyDown={onKeyDown}
              className={`cursor-pointer rounded-[6px] py-1 underline decoration-j-correction decoration-2 underline-offset-[6px] [box-decoration-break:clone] ${open.includes(e.i) ? "bg-j-error-mark" : "hover:bg-j-error-mark/50"}`}
            >
              {/* Il numero non si stacca dalla prima parola */}
              <span className="whitespace-nowrap">
                <span className={`${BADGE} mr-1.5 align-middle ${seen.includes(e.i) ? "bg-[#fff] text-j-correction" : "bg-j-correction text-[#fff]"}`}>
                  <span className="sr-only">{seen.includes(e.i) ? "Errore già aperto " : "Errore da aprire "}</span>
                  {e.i + 1}
                </span>
                {first}
              </span>
              {e.wrong.slice(first.length)}
            </span>
          </span>
        );
      })}
      {text.slice(last ? last.at + last.wrong.length : 0)}
    </>
  );
}

/** Sotto la frase, sulle righe: la correzione in rosso corsivo e il perché */
function Fix({ index, onClose }: { index: number; onClose: () => void }) {
  const { correction, why } = ERRORS[index];
  return (
    <div className="flex items-start gap-2">
      <div className="min-w-0 flex-1">
        <p className={`${LINE} font-bold italic text-j-correction [html[data-reading-font=dyslexia]_&]:not-italic`}>
          <span aria-hidden="true">{index + 1}. </span>
          <span className="sr-only">Correzione: </span>
          {correction ?? CORRECTION.missing}
        </p>
        <p className={`${LINE} [&_.text-j-latin]:text-j-latin-ink`}>
          <b>Perché:</b> {why ? <Rich text={why} /> : CORRECTION.missingWhy}
        </p>
      </div>
      <div className="-my-0.5 shrink-0 [&>button]:bg-transparent [&>button]:text-j-ink [&>button:hover]:bg-j-error-mark/50">
        <CloseButton label={`Chiudi la correzione ${index + 1}`} onClick={onClose} />
      </div>
    </div>
  );
}
