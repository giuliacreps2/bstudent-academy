import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/journal/Button";
import { AaButton } from "@/components/flow/AaButton";

/* =====================================================================
   Schermate a tutto schermo dell'MVP (mockup del 27/12/2026): pezzi comuni a tutti i flussi.
   - FlowScreen: testata, titolo, contenuto e bottoni in fondo. Largo come le altre pagine (1120px).
     Da computer tre schemi sulle 6 colonne: COLS_4_2 (guardo una cosa, accanto c'è il resto),
     COLS_3_3 (confronto due cose) e center (un solo messaggio, 4 colonne al centro).
   - Bottoni alti 48px, uno solo bianco per schermata: sul telefono a tutta larghezza, da computer larghi quanto la scritta.
     L'azione secondaria è testo sottolineato.
   - Titoli: pagina 30/44px, titolo grande nella pagina 38px, titoletto 22px, card 17px.
   - FlowHeader: la testata. A sinistra indietro (←), chiudi (✕) o pausa (❚❚); al centro
     un'etichetta («Prima di tradurre») o il passo («Frase 1 di 3») con la barra bianca e il timer;
     a destra «Aa», solo negli esercizi (traduce, rilegge, correzione); altrimenti sta nell'account.
   - Cream: il foglio crema della versione; DarkCard: la nota scura di quello che si legge.
   Si usano dentro app/(play), che non ha la barra.
   ===================================================================== */

export type LeadKind = "back" | "close" | "pause";

const LEAD_SYMBOL: Record<LeadKind, string> = {
  back: "←",
  close: "✕",
  pause: "❚❚",
};

const ROUND =
  "flex size-12 shrink-0 items-center justify-center rounded-full bg-j-control text-[18px] font-bold text-j-on-night hover:bg-j-control-hover";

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
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={ROUND}
    >
      {symbol}
    </button>
  );
}

/** Barra del passo: bianca su binario chiaro, rossa a fine tempo */
export function StepBar({
  value,
  max,
  label,
  timeUp = false,
  thin = false,
  fillDelay,
}: {
  value: number;
  max: number;
  label: string;
  timeUp?: boolean;
  thin?: boolean;
  /** All'arrivo si riempie da zero fino al livello, dopo questi millisecondi. Senza: è già piena */
  fillDelay?: number;
}) {
  const pct =
    max > 0 ? Math.min(100, Math.round((value / max) * 1000) / 10) : 0;
  return (
    <span
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={`block overflow-hidden rounded-full bg-white/16 ${thin ? "h-2" : "h-2.5"}`}
    >
      <span
        className={`block h-full rounded-full ${timeUp ? "bg-j-time-up" : "bg-[#fff]"} ${fillDelay === undefined ? "" : "transition-[width] duration-900 ease-out motion-safe:starting:w-0! motion-reduce:transition-none"}`}
        style={{
          width: `${pct}%`,
          transitionDelay:
            fillDelay === undefined ? undefined : `${fillDelay}ms`,
        }}
      />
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
  step?: {
    label: string;
    value: number;
    max: number;
    timer?: string;
    timeUp?: boolean;
  };
  /** Al posto di etichetta e passo (es. i cerchi delle domande in Interrogazione) */
  center?: ReactNode;
  /** «Aa»: dove si fa un esercizio */
  aa?: boolean;
}) {
  return (
    <header className="relative z-20 flex min-h-[61px] items-center gap-3.5">
      {lead && <RoundButton {...lead} />}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        {center}
        {eyebrow && (
          <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-muted-soft">
            {eyebrow}
          </p>
        )}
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
            <StepBar
              value={step.value}
              max={step.max}
              label={step.label}
              timeUp={step.timeUp}
            />
          </>
        )}
      </div>
      {aa && <AaButton />}
    </header>
  );
}

const GRID = "grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-6";
export const COLS_4_2 = `${GRID} @min-[960px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]`;
export const COLS_3_3 = `${GRID} @min-[960px]:grid-cols-2`;

/** La schermata. Sul telefono i bottoni stanno in basso; da computer subito sotto il contenuto */
export function FlowScreen({
  header,
  title,
  lead,
  actions,
  center = false,
  children,
}: {
  header: ReactNode;
  title?: ReactNode;
  lead?: ReactNode;
  /** Prima il bottone principale, poi il secondario */
  actions?: ReactNode;
  /** Un solo messaggio: 4 colonne al centro */
  center?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="@container -mt-4 md:mt-0">
      <div className="flex flex-col gap-4 max-md:min-h-[calc(100dvh-4rem)] md:gap-6">
        {header}
        <div
          className={`flex flex-1 flex-col gap-5 md:gap-6 ${center ? "mx-auto w-full max-w-[733px]" : ""}`}
        >
          {title && <FlowTitle lead={lead}>{title}</FlowTitle>}
          {children}
          {actions && (
            <div
              className={`mt-auto flex flex-col items-center gap-2 pt-2 md:mt-0 md:flex-row-reverse md:gap-6 ${center ? "md:justify-center" : "md:justify-start"}`}
            >
              {actions}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Bottone principale bianco: uno solo per schermata */
export function PrimaryAction({
  href,
  onClick,
  arrow = false,
  children,
}: {
  href?: string;
  onClick?: () => void;
  arrow?: boolean;
  children: ReactNode;
}) {
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          size={18}
          strokeWidth={2.75}
          className="shrink-0"
        />
      )}
    </>
  );
  const cls = "w-full py-2 md:w-auto";
  return href ? (
    <Button href={href} className={cls}>
      {content}
    </Button>
  ) : (
    <Button className={cls} onClick={onClick}>
      {content}
    </Button>
  );
}

/** Azione secondaria: testo sottolineato */
export function TertiaryAction({
  href,
  onClick,
  children,
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const cls = "underline underline-offset-4";
  return href ? (
    <Button href={href} variant="tertiary" className={cls}>
      {children}
    </Button>
  ) : (
    <Button variant="tertiary" onClick={onClick} className={cls}>
      {children}
    </Button>
  );
}

/** Titolo della pagina con il testo sotto */
export function FlowTitle({
  children,
  lead,
  center = false,
}: {
  children: ReactNode;
  lead?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-2 ${center ? "text-center" : ""}`}>
      <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.01em] md:text-[44px] md:leading-[1.05]">
        {children}
      </h1>
      {lead && (
        <div className="text-[17px] leading-normal text-j-on-night-muted">
          {lead}
        </div>
      )}
    </div>
  );
}

/** Il foglio crema: la versione, il latino e quello che scrive lo studente */
export function Cream({
  children,
  className = "",
  as: Tag = "div",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
  labelledBy?: string;
}) {
  return (
    <Tag
      aria-labelledby={labelledBy}
      className={`j-on-paper rounded-j-sheet bg-j-paper text-j-ink shadow-j-paper ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Nota scura (#2A2440): quello che si legge, spiegazioni, griglia */
export function DarkCard({
  children,
  className = "",
  as: Tag = "div",
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "li";
  labelledBy?: string;
}) {
  return (
    <Tag
      aria-labelledby={labelledBy}
      className={`rounded-j-note bg-j-note-solid text-j-on-night ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Etichetta in maiuscolo sopra un blocco */
export function Label({
  children,
  tone = "night",
  className = "",
}: {
  children: ReactNode;
  tone?: "night" | "paper" | "red";
  className?: string;
}) {
  const color =
    tone === "paper"
      ? "text-j-ink-muted"
      : tone === "red"
        ? "text-j-correction"
        : "text-j-muted-soft";
  return (
    <p
      className={`text-[12px] font-extrabold uppercase tracking-[0.1em] ${color} ${className}`}
    >
      {children}
    </p>
  );
}

/** «🧪 Corregge l'AI: può commettere errori» (DECISIONI: dove corregge l'AI c'è sempre l'avvertenza) */
export function AiNotice({
  children = "Corregge l’AI: può commettere errori",
}: {
  children?: ReactNode;
}) {
  return (
    <p className="pt-2.5 text-[12px] leading-snug text-j-muted-soft">
      <span aria-hidden="true">🧪 </span>
      {children}
    </p>
  );
}
