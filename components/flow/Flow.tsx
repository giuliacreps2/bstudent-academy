import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/journal/Button";
import { AaButton } from "@/components/flow/AaButton";

/* =====================================================================
   Schermate a tutto schermo dell'MVP (mockup del 27/12/2026): pezzi comuni a tutti i flussi.
   - FlowScreen: la colonna della schermata, con i bottoni in fondo (FlowActions).
   - FlowHeader: la testata. A sinistra indietro (←), chiudi (✕) o pausa (❚❚); al centro
     un'etichetta («Prima di tradurre») o il passo («Frase 1 di 3») con la barra bianca e il timer;
     a destra «Aa» dove c'è da leggere.
   - Cream: il foglio crema della versione; DarkCard: la nota scura di quello che si legge.
   Si usano dentro app/(play), che non ha la barra.
   ===================================================================== */

export type LeadKind = "back" | "close" | "pause";

const LEAD_SYMBOL: Record<LeadKind, string> = { back: "←", close: "✕", pause: "❚❚" };

const ROUND =
  "flex size-11 shrink-0 items-center justify-center rounded-full bg-j-control text-[18px] font-bold text-j-on-night hover:bg-j-control-hover";

/** Bottone tondo della testata: link se ha href, altrimenti bottone */
export function RoundButton({
  kind,
  label,
  href,
  onClick,
}: {
  kind: LeadKind;
  label: string;
  href?: string;
  onClick?: () => void;
}) {
  const symbol = <span aria-hidden="true">{LEAD_SYMBOL[kind]}</span>;
  if (href)
    return (
      <Link href={href} aria-label={label} className={ROUND}>
        {symbol}
      </Link>
    );
  return (
    <button type="button" aria-label={label} onClick={onClick} className={ROUND}>
      {symbol}
    </button>
  );
}

/** Barra del passo: bianca su binario chiaro, rossa a fine tempo */
export function StepBar({ value, max, label, timeUp = false, thin = false }: { value: number; max: number; label: string; timeUp?: boolean; thin?: boolean }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 1000) / 10) : 0;
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={`block overflow-hidden rounded-full bg-white/16 ${thin ? "h-2" : "h-2.5"}`}
    >
      <span className={`block h-full rounded-full ${timeUp ? "bg-j-time-up" : "bg-[#fff]"}`} style={{ width: `${pct}%` }} />
    </span>
  );
}

export function FlowHeader({
  lead,
  eyebrow,
  step,
  center,
  aa = false,
}: {
  lead?: { kind: LeadKind; label: string; href?: string; onClick?: () => void };
  /** Etichetta piccola in maiuscolo: «Versione · verifica giovedì» */
  eyebrow?: string;
  /** Il passo: «Frase 1 di 3», con barra e timer */
  step?: { label: string; value: number; max: number; timer?: string; timeUp?: boolean };
  /** Al posto di etichetta e passo (es. i cerchi delle domande in Interrogazione) */
  center?: ReactNode;
  /** «Aa»: solo dove c'è da leggere */
  aa?: boolean;
}) {
  return (
    <header className="relative flex items-center gap-3.5">
      {lead && <RoundButton {...lead} />}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {center}
        {eyebrow && <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-muted-soft">{eyebrow}</p>}
        {step && (
          <>
            <div className="flex items-center justify-between gap-2 text-[15px] font-bold">
              <p>{step.label}</p>
              {step.timer && (
                <p>
                  <span aria-hidden="true">⏱ </span>
                  <span className="sr-only">Tempo rimasto: </span>
                  {step.timer}
                </p>
              )}
            </div>
            <StepBar value={step.value} max={step.max} label={step.label} timeUp={step.timeUp} />
          </>
        )}
      </div>
      {aa && <AaButton />}
    </header>
  );
}

/**
 * La schermata: testata, contenuto, e i bottoni in fondo (footer).
 * Sul telefono occupa tutta l'altezza e i bottoni stanno in basso; da computer la colonna resta stretta.
 */
export function FlowScreen({
  header,
  footer,
  className = "",
  gap = "gap-5",
  wide = false,
  children,
}: {
  header?: ReactNode;
  footer?: ReactNode;
  className?: string;
  gap?: string;
  /** Colonna larga: per le schermate da computer */
  wide?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={`mx-auto flex min-h-[calc(100dvh-5rem)] w-full flex-col ${wide ? "max-w-[1120px]" : "max-w-[560px]"} ${className}`}
    >
      <div className={`flex flex-1 flex-col ${gap}`}>
        {header}
        {children}
      </div>
      {footer && <div className="flex flex-col items-center gap-2 pt-5">{footer}</div>}
    </div>
  );
}

/** Bottone principale bianco a tutta larghezza (52px) */
export function PrimaryAction({ href, onClick, children, disabled }: { href?: string; onClick?: () => void; children: ReactNode; disabled?: boolean }) {
  const cls = "min-h-[52px] text-[17px]";
  return href ? (
    <Button href={href} block className={cls} disabled={disabled}>
      {children}
    </Button>
  ) : (
    <Button block className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </Button>
  );
}

/** Link sottolineato sotto il bottone principale */
export function TertiaryAction({ href, onClick, children }: { href?: string; onClick?: () => void; children: ReactNode }) {
  return href ? (
    <Button href={href} variant="tertiary" className="text-[16px] underline underline-offset-4">
      {children}
    </Button>
  ) : (
    <Button variant="tertiary" onClick={onClick} className="text-[16px] underline underline-offset-4">
      {children}
    </Button>
  );
}

/** Titolo grande della schermata (34/800) con il testo sotto */
export function FlowTitle({ children, size = "lg", lead, id }: { children: ReactNode; size?: "lg" | "md"; lead?: ReactNode; id?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h1 id={id} className={`font-extrabold leading-[1.12] ${size === "lg" ? "text-[34px]" : "text-[30px]"}`}>
        {children}
      </h1>
      {lead && <div className="text-[17px] leading-snug text-j-muted-soft">{lead}</div>}
    </div>
  );
}

/** Il foglio crema: la versione, il latino e quello che scrive lo studente */
export function Cream({ children, className = "", as: Tag = "div", labelledBy }: { children: ReactNode; className?: string; as?: "div" | "section" | "article"; labelledBy?: string }) {
  return (
    <Tag aria-labelledby={labelledBy} className={`j-on-paper rounded-j-sheet bg-j-paper text-j-ink shadow-j-paper ${className}`}>
      {children}
    </Tag>
  );
}

/** Nota scura (#2A2440): quello che si legge, spiegazioni, griglia */
export function DarkCard({ children, className = "", as: Tag = "div", labelledBy }: { children: ReactNode; className?: string; as?: "div" | "section" | "article" | "li"; labelledBy?: string }) {
  return (
    <Tag aria-labelledby={labelledBy} className={`rounded-j-note bg-j-note-solid text-j-on-night ${className}`}>
      {children}
    </Tag>
  );
}

/** Etichetta in maiuscolo sopra un blocco */
export function Label({ children, tone = "night", className = "" }: { children: ReactNode; tone?: "night" | "paper" | "red"; className?: string }) {
  const color = tone === "paper" ? "text-j-ink-muted" : tone === "red" ? "text-j-correction" : "text-j-muted-soft";
  return <p className={`text-[12px] font-extrabold uppercase tracking-[0.1em] ${color} ${className}`}>{children}</p>;
}

/** «🧪 Corregge l'AI: può commettere errori» (DECISIONI: dove corregge l'AI c'è sempre l'avvertenza) */
export function AiNotice({ children = "Corregge l’AI: può commettere errori" }: { children?: ReactNode }) {
  return (
    <p className="text-[15px] leading-snug text-j-muted-soft">
      <span aria-hidden="true">🧪 </span>
      {children}
    </p>
  );
}
