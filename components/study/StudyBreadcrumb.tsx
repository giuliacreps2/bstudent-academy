import Link from "next/link";
import { Fragment } from "react";

/**
 * Percorso in alto (wireframe Studia02–Studia08): «Studia › Ablativo assoluto · Pezzo 1 di 4».
 * Le voci con href sono link; l'ultima parte (dopo «·») è testo.
 */
export function StudyBreadcrumb({ items, tail }: { items: { label: string; href?: string }[]; tail?: string }) {
  return (
    <nav aria-label="Dove sei" className="text-[15px] text-j-on-night-muted">
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && <span aria-hidden="true"> › </span>}
          {item.href ? (
            <Link href={item.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-j-on-night hover:underline">
              {item.label}
            </Link>
          ) : (
            <span>{item.label}</span>
          )}
        </Fragment>
      ))}
      {tail && <span> · {tail}</span>}
    </nav>
  );
}

/** Etichetta dei riquadri, es. «COME LO STUDIAMO» */
export function BoxLabel({ children, id, onScene = false }: { children: React.ReactNode; id?: string; onScene?: boolean }) {
  return (
    <p id={id} className={`text-xs font-bold uppercase tracking-[0.08em] ${onScene ? "text-j-on-night-muted" : "text-j-ink-muted"}`}>
      {children}
    </p>
  );
}
