import Link from "next/link";
import type { ReactNode } from "react";

// Bottone del kit «BStudent Notte».
// primary: gradiente d'azione, uno solo per schermata · secondary: contorno inchiostro · text: uscita morbida
export type BsButtonVariant = "primary" | "secondary" | "text";

const variantClass: Record<BsButtonVariant, string> = {
  primary: "bs-btn-primary",
  secondary: "bs-btn-secondary",
  text: "inline-flex min-h-11 items-center text-sm font-bold text-accent underline underline-offset-4",
};

type Common = {
  variant?: BsButtonVariant;
  block?: boolean;
  className?: string;
  children: ReactNode;
};

export function bsButtonClass(variant: BsButtonVariant = "primary", block = false, className = "") {
  return `${variantClass[variant]} ${block ? "w-full" : ""} ${className}`.trim();
}

/** Bottone che porta a una pagina */
export function BsLinkButton({ href, variant, block, className, children }: Common & { href: string }) {
  return (
    <Link href={href} className={bsButtonClass(variant, block, className)}>
      {children}
    </Link>
  );
}

/**
 * Bottone disabilitato: niente gradiente, bordo tratteggiato e un'etichetta che dice cosa manca
 * (es. «Alle 21:40»), mai un bottone muto.
 */
export function BsDisabledButton({ variant = "secondary", block, className, children }: Omit<Common, "variant"> & { variant?: BsButtonVariant }) {
  return (
    <span
      aria-disabled="true"
      className={`${bsButtonClass(variant, block, className)} cursor-not-allowed border-dashed border-control text-ink-muted hover:bg-transparent`}
    >
      {children}
    </span>
  );
}
