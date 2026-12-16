import type { ReactNode } from "react";

/* Nota tono su tono (tavola 02): bianco all'8% sulla notte, raggio 22, testo normale e mai corsivo.
   È il formato dei riquadri sul fondo quando c'è un foglio grande, e del calendario. */

export function NoteLabel({ children, id, className = "" }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <p id={id} className={`text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted ${className}`}>
      {children}
    </p>
  );
}

export function Note({
  label,
  labelId,
  action,
  as: Tag = "section",
  solid = false,
  className = "",
  children,
}: {
  /** Etichetta in maiuscolo sopra il testo, es. «La tua nota» */
  label?: ReactNode;
  /** id dell'etichetta: con as="section" la sezione prende il suo nome */
  labelId?: string;
  /** A destra dell'etichetta: di solito un Button tertiary */
  action?: ReactNode;
  as?: "section" | "div" | "aside" | "article" | "li";
  /** Tono pieno (#2A2442) invece del bianco all'8%: per le note sopra immagini o altre note */
  solid?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Tag
      aria-labelledby={Tag === "section" && labelId ? labelId : undefined}
      className={`rounded-j-note px-5 py-5 text-j-on-night not-italic md:px-6 ${solid ? "bg-j-note-solid" : "bg-j-note"} ${className}`}
    >
      {(label || action) && (
        <div className="-mt-2 mb-1 flex min-h-11 items-center justify-between gap-4">
          {label ? <NoteLabel id={labelId}>{label}</NoteLabel> : <span />}
          {action}
        </div>
      )}
      {children}
    </Tag>
  );
}
