import Link from "next/link";
import type { ReactNode } from "react";
import { AiNotice, Cream, DarkCard, FlowHeader, FlowScreen, FlowTitle, PrimaryAction, RoundButton, TertiaryAction } from "@/components/flow/Flow";
import { AnswerField, WhyCard, WrittenCard } from "@/components/flow/Correction";
import { VoiceCircle } from "@/components/flow/VoiceCircle";
import { AaButton } from "@/components/flow/AaButton";
import { CORRECTION_CTA, CORRECTION_TITLE, ERRORS, PARTS, STEPS, type CorrectionData, type PartNo, type Sentence, type StepNo } from "@/lib/mvp/studia";

/* =====================================================================
   Pezzi delle schermate di Studia (mockup/studia, 27/12/2026).
   - StudyHeader: ←, il passo («La spiegazione · 2 di 5») con le 5 barre, «Aa»;
   - PartTabs: Che cos'è · Come si forma · Come si traduce, con ✓ sulle parti fatte;
   - Board: la lavagna verde con la cornice di legno;
   - SentenceCard: le frasi crema (fatta, da fare col campo, ancora da fare);
   - Announce, VoiceScreen, CorrectionScreen: le schermate che si ripetono.
   ===================================================================== */

export function StudyHeader({ back, step, aa = true }: { back: string; step: StepNo; aa?: boolean }) {
  const label = STEPS[step - 1];
  return (
    <header className="flex items-center gap-3.5">
      <RoundButton kind="back" label="Indietro" href={back} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-[16px] font-bold">
          {label} <span className="font-normal text-j-muted-soft">· {step} di 5</span>
        </p>
        <div role="progressbar" aria-label={`Passo ${step} di 5: ${label}`} aria-valuemin={0} aria-valuemax={5} aria-valuenow={step} className="flex gap-[5px]">
          {STEPS.map((s, i) => (
            <span key={s} className={`h-1.5 flex-1 rounded-full ${i < step ? "bg-[#fff]" : "bg-white/16"}`} />
          ))}
        </div>
      </div>
      {aa && <AaButton />}
    </header>
  );
}

export function PartTabs({ current, done }: { current: PartNo | null; done: number }) {
  return (
    <ol aria-label="Le tre parti della spiegazione" className="-mx-1 flex items-center justify-between gap-1 text-[14px]">
      {PARTS.map((p, i) => {
        const on = i === current;
        return (
          <li
            key={p}
            aria-current={on ? "step" : undefined}
            className={`whitespace-nowrap rounded-full ${on ? "bg-j-control px-3 py-2 font-extrabold" : "px-0.5 py-2 text-j-muted-soft"}`}
          >
            {i < done && !on && <span aria-hidden="true">✓ </span>}
            {i < done && !on && <span className="sr-only">fatta: </span>}
            {p}
          </li>
        );
      })}
    </ol>
  );
}

/** La lavagna verde: solo per le spiegazioni (DECISIONI) */
export function Board({ children, label, tight = false }: { children: ReactNode; label: string; tight?: boolean }) {
  return (
    <section
      aria-label={label}
      className={`flex flex-col items-center gap-2 rounded-[16px] border-8 border-[#8A5A34] bg-[#1F4D41] px-4 text-center text-[#fff] ${tight ? "pb-[18px] pt-5" : "pb-[30px] pt-8"}`}
    >
      {children}
    </section>
  );
}
export function BoardLine() {
  return <span aria-hidden="true" className="my-3 h-px w-full bg-white/30" />;
}
export function BoardLabel({ children }: { children: ReactNode }) {
  return <p className="text-[16px] font-semibold text-[#D5EBE0]">{children}</p>;
}

/** La schermata della lavagna: «Adesso è chiaro →» e il link per tornare indietro */
export function BoardScreen({
  header,
  board,
  next,
  back,
  backLabel,
  title,
  cta = "Adesso è chiaro →",
}: {
  header: ReactNode;
  board: ReactNode;
  next: string;
  back?: string;
  backLabel?: string;
  title?: ReactNode;
  cta?: string;
}) {
  return (
    <FlowScreen
      header={header}
      footer={
        <>
          <PrimaryAction href={next}>{cta}</PrimaryAction>
          {back && backLabel && <TertiaryAction href={back}>{backLabel}</TertiaryAction>}
        </>
      }
    >
      {title}
      <div className="flex flex-1 flex-col justify-center">{board}</div>
    </FlowScreen>
  );
}

/** «Prova a tradurre», «Ripeti tutto»: una scritta grande al centro */
export function Announce({ header, title, next, later }: { header: ReactNode; title: string; next: string; later: string }) {
  return (
    <FlowScreen
      header={header}
      footer={
        <>
          <PrimaryAction href={next}>Inizio →</PrimaryAction>
          <TertiaryAction href={later}>Torno dopo</TertiaryAction>
        </>
      }
    >
      <h1 className="flex flex-1 items-center justify-center text-center text-[48px] font-extrabold leading-tight">{title}</h1>
    </FlowScreen>
  );
}

/** Lo ripete a voce: la nota scura con la domanda e il cerchio «Dillo a voce» */
export function VoiceScreen({
  header,
  title,
  lead,
  next,
  back,
  backLabel,
  tabs,
}: {
  header: ReactNode;
  title: string;
  lead?: string;
  next: string;
  back: string;
  backLabel: string;
  tabs?: ReactNode;
}) {
  return (
    <FlowScreen
      header={header}
      footer={
        <>
          <PrimaryAction href={next}>L’ho detto →</PrimaryAction>
          <TertiaryAction href={back}>{backLabel}</TertiaryAction>
        </>
      }
    >
      {tabs}
      <DarkCard className="flex flex-col rounded-[28px] px-[22px] pb-[26px] pt-6">
        <h1 className="text-[30px] font-extrabold leading-[1.15]">{title}</h1>
        {lead && <p className="pt-2 text-[18px] text-j-muted-soft">{lead}</p>}
      </DarkCard>
      <VoiceCircle mode="speak" />
    </FlowScreen>
  );
}

/** Una frase crema: fatta (latino + traduzione in grassetto), da fare (latino azzurro, parole, campo) o ancora da fare */
export function SentenceCard({ s, id }: { s: Sentence; id: string }) {
  return (
    <Cream className="flex flex-col gap-1.5 px-5 pb-[18px] pt-4">
      {s.current ? (
        <>
          <p className="rounded-[14px] bg-j-latin px-6 py-3 text-[19px] leading-snug text-j-ink">{s.source}</p>
          {s.words && (
            <ul className="flex flex-wrap gap-x-4 gap-y-1 px-0.5 pb-1.5 pt-1 text-[16px]">
              {s.words.map(([a, b]) => (
                <li key={a}>
                  {a} = <b>{b}</b>
                </li>
              ))}
            </ul>
          )}
          <AnswerField id={id} label={s.current.label} defaultValue={s.current.value} rows={2} />
        </>
      ) : (
        <>
          <p className="text-[19px] leading-snug">{s.source}</p>
          {s.done && <p className="text-[23px] font-extrabold leading-tight">{s.done}</p>}
        </>
      )}
    </Cream>
  );
}

/** La correzione, come in Versione: «Errore 1 di 3», «Hai scritto», «Perché» */
export function CorrectionScreen({ back, data, next }: { back: string; data: CorrectionData; next: string }) {
  return (
    <FlowScreen
      header={
        <FlowHeader
          lead={{ kind: "back", label: "Indietro", href: back }}
          step={{ label: `Errore ${ERRORS.value} di ${ERRORS.max}`, value: ERRORS.value, max: ERRORS.max }}
          aa
        />
      }
      footer={<PrimaryAction href={next}>{CORRECTION_CTA}</PrimaryAction>}
    >
      <FlowTitle size="md" lead={<AiNotice />}>
        {CORRECTION_TITLE}
      </FlowTitle>
      <WrittenCard written={data.written} correction={data.correction} />
      <WhyCard why={data.why} />
    </FlowScreen>
  );
}

/** Tasto bianco con il testo scuro, per le risposte alle domande delle Basi */
export function AnswerLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="flex min-h-[54px] w-full items-center rounded-[16px] border-2 border-[rgba(42,33,64,.22)] bg-[#fff] px-5 text-[20px] font-bold text-j-ink no-underline hover:bg-[#f3eef9]"
    >
      {children}
    </Link>
  );
}
