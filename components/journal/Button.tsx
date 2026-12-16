import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/* =====================================================================
   Bottone del kit «Journal» (tavola 01). Niente gradienti.
   - surface="night" (sul fondo): primario bianco, secondario --j-note-solid, terziario solo testo --j-tertiary.
   - surface="paper" (sulla carta): primario notte, terziario testo notte sottolineato.
     Il secondario sulla carta è ancora da decidere (README regola 9): per ora si comporta come il terziario.
   Con href diventa un link (next/link); disabled su un link lo toglie dal tocco (aria-disabled).
   ===================================================================== */

export type ButtonVariant = "primary" | "secondary" | "tertiary";
export type ButtonSurface = "night" | "paper";
export type ButtonSize = "md" | "lg";

type Common = {
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  size?: ButtonSize;
  /** Occupa tutta la larghezza */
  block?: boolean;
  className?: string;
  children: ReactNode;
};

type AsButton = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };
type AsLink = Common &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & { href: string; disabled?: boolean };

export type ButtonProps = AsButton | AsLink;

const BASE =
  "inline-flex select-none items-center justify-center gap-2 rounded-j-pill font-bold transition-colors duration-150 motion-reduce:transition-none";

const SIZE: Record<ButtonSize, string> = {
  md: "min-h-12 px-6 text-[16px]",
  lg: "min-h-14 px-7 text-[17px]",
};

const TONE: Record<ButtonSurface, Record<ButtonVariant, string>> = {
  night: {
    primary:
      "bg-j-on-night text-j-night hover:bg-[#ece6f7] active:bg-[#dcd4ee] aria-disabled:bg-white/35 aria-disabled:text-j-night/70 disabled:bg-white/35 disabled:text-j-night/70",
    secondary:
      "bg-j-note-solid text-j-on-night hover:bg-j-note-solid-hover active:bg-[#221c3a] aria-disabled:bg-j-note aria-disabled:text-white/45 disabled:bg-j-note disabled:text-white/45",
    tertiary:
      "!min-h-11 !px-2 text-j-tertiary hover:text-j-on-night active:text-[#ddd8f0] aria-disabled:text-j-tertiary/45 disabled:text-j-tertiary/45",
  },
  paper: {
    primary:
      "bg-j-night text-j-on-night hover:bg-j-night-hover active:bg-black aria-disabled:bg-j-night/40 disabled:bg-j-night/40",
    // TODO (Giulia): secondario sulla carta da decidere; contorno e lavanda scartati
    secondary:
      "!min-h-11 !px-2 text-j-ink underline underline-offset-4 hover:decoration-2 active:text-j-night aria-disabled:text-j-ink/45 disabled:text-j-ink/45",
    tertiary:
      "!min-h-11 !px-2 text-j-ink underline underline-offset-4 hover:decoration-2 active:text-j-night aria-disabled:text-j-ink/45 disabled:text-j-ink/45",
  },
};

export function buttonClass({
  variant = "primary",
  surface = "night",
  size = "md",
  block = false,
  className = "",
}: Pick<Common, "variant" | "surface" | "size" | "block" | "className">): string {
  return `${BASE} ${SIZE[size]} ${TONE[surface][variant]} disabled:cursor-not-allowed aria-disabled:cursor-not-allowed ${
    block ? "w-full" : ""
  } ${className}`.trim();
}

/** Toglie le prop del kit, così il resto va all'elemento HTML */
function domProps<T extends Common>(props: T): Omit<T, keyof Common> {
  const rest: Record<string, unknown> = { ...props };
  for (const key of ["variant", "surface", "size", "block", "className", "children"]) delete rest[key];
  return rest as Omit<T, keyof Common>;
}

export function Button(props: ButtonProps) {
  const cls = buttonClass(props);

  if (props.href !== undefined) {
    const { href, disabled, ...rest } = domProps(props as AsLink);
    if (disabled) {
      // Un link disattivo non porta da nessuna parte: niente href, aria-disabled
      return (
        <a role="link" aria-disabled="true" className={cls} {...rest}>
          {props.children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...rest}>
        {props.children}
      </Link>
    );
  }

  const { type = "button", ...rest } = domProps(props as AsButton);
  return (
    <button type={type} className={cls} {...rest}>
      {props.children}
    </button>
  );
}
