import type { ReactNode } from "react";
import { DarkCard } from "@/components/flow/Flow";
import { LINE, LINE_LABEL, LinedSheet } from "@/components/flow/LinedSheet";

/* =====================================================================
   Correzione, un errore alla volta: lo stesso schema in Versione, Serie, Studia e Interrogazione
   (DECISIONI). Pezzi:
   - Rich: testo con i segni dei mockup (errore rosa, latino azzurro, grassetto, barrato, rosso);
   - WrittenCard: «Hai scritto» con l'errore evidenziato, poi la «Correzione» in rosso
     oppure il campo «Riprova tu» (children);
   - WhyCard: «Perché», nota scura con la parola latina in azzurro;
   - AnswerField: il campo bianco col bordo blu dove scrive lo studente.
   ===================================================================== */

export type Mark = "error" | "latin" | "latin-bg" | "bold" | "strike" | "red";
export type RichPart = string | { text: string; mark: Mark };
export type RichText = RichPart[];

const MARK: Record<Mark, string> = {
  error: "rounded-[6px] bg-j-error-mark px-1 py-px text-j-ink [box-decoration-break:clone]",
  latin: "font-bold text-j-latin",
  "latin-bg": "rounded-[6px] bg-j-latin px-1 py-px text-j-ink [box-decoration-break:clone]",
  bold: "font-extrabold",
  strike: "text-j-ink-muted line-through",
  red: "font-extrabold text-j-correction",
};

export function Rich({ text }: { text: RichText }) {
  return (
    <>
      {text.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : part.mark === "strike" ? (
          <s key={i} className={MARK.strike}>
            {part.text}
          </s>
        ) : part.mark === "error" ? (
          <mark key={i} className={MARK.error}>
            <span className="sr-only">errore: </span>
            {part.text}
          </mark>
        ) : (
          <span key={i} className={MARK[part.mark]}>
            {part.text}
          </span>
        ),
      )}
    </>
  );
}

/** «Hai scritto», con l'errore in rosa; sotto la correzione in rosso o il campo per riprovare */
export function WrittenCard({
  written,
  correction,
  label = "Hai scritto",
  children,
}: {
  written: RichText;
  /** «Lanciati i giavellotti, i soldati…» */
  correction?: string;
  label?: string;
  /** Al posto della correzione: il campo «Riprova tu» */
  children?: ReactNode;
}) {
  return (
    <LinedSheet as="div" className="pl-[52px] pr-5">
      <p className={LINE_LABEL}>{label}</p>
      <p className={LINE}>
        <Rich text={written} />
      </p>
      {correction && (
        <div>
          <p className={`${LINE_LABEL} !text-j-correction`}>Correzione</p>
          <p className="mb-0! text-[22px] font-extrabold leading-[40px]! text-j-correction">{correction}</p>
        </div>
      )}
      {children && <div className="mt-2">{children}</div>}
    </LinedSheet>
  );
}

/** «Perché»: la spiegazione dell'errore */
export function WhyCard({ why, title = "Perché" }: { why: RichText; title?: string }) {
  return (
    <DarkCard className="flex flex-col gap-1.5 px-5 py-[18px]">
      <h2 className="text-[17px] font-extrabold">{title}</h2>
      <p className="text-[17px] leading-snug">
        <Rich text={why} />
      </p>
    </DarkCard>
  );
}

/** Campo bianco col bordo blu: dove lo studente scrive la traduzione */
export function AnswerField({
  id,
  label,
  defaultValue = "",
  rows = 3,
  placeholder,
  hideLabel = false,
}: {
  id: string;
  label: string;
  /** Testo già scritto (dati di esempio dei mockup) */
  defaultValue?: string;
  rows?: number;
  placeholder?: string;
  hideLabel?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-[14px] font-bold text-j-ink"}>
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full resize-none rounded-j-control border-2 border-j-latin-ink bg-[#fff] px-3.5 py-3 text-[18px] leading-[1.4] text-j-ink placeholder:text-j-ink-muted/70"
      />
    </div>
  );
}
