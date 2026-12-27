import Link from "next/link";
import type { ReactNode } from "react";

/* =====================================================================
   Pezzi delle pagine del genitore (mockup/genitore, tema bianco, 27/12/2026).
   I colori del tema bianco non sono tra i token --j-* (che sono della notte): stanno qui, in un posto solo.
   ===================================================================== */

export const PC = {
  ink: "#17112D",
  muted: "#5A5070",
  primary: "#3A2066",
  soft: "#EFE8FA",
  lavender: "#DCCDF2",
  panel: "#F4EFFB",
  line: "#DDD3EC",
  border: "#8C7DA0",
  chip: "#E9E0F7",
  yellow: "#F7E9A9",
  mint: "#BDEBD3",
  pink: "#F1B9D2",
  paper: "#F5F0E5",
  red: "#B3261E",
} as const;

const BTN = "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-6 text-center text-[17px] font-bold leading-tight no-underline";
const TONE = {
  primary: "bg-[#3A2066] text-white hover:bg-[#4a2a80]",
  soft: "bg-[#EFE8FA] text-[#3A2066] hover:bg-[#e4daf6]",
  white: "bg-white text-[#3A2066] hover:bg-[#f7f3fc]",
  night: "bg-[#17112D] text-white hover:bg-[#2a2140]",
  off: "cursor-not-allowed bg-[#DDD3EC] text-[#5A5070]",
};

export function PButton({
  href,
  onClick,
  tone = "primary",
  disabled = false,
  children,
  className = "",
}: {
  href?: string;
  onClick?: () => void;
  tone?: keyof typeof TONE;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}) {
  const cls = `${BTN} ${disabled ? TONE.off : TONE[tone]} ${className}`;
  if (href && !disabled)
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

export function PLink({ href, onClick, children }: { href?: string; onClick?: () => void; children: ReactNode }) {
  const cls = "inline-flex min-h-11 items-center whitespace-nowrap px-2 text-[16px] font-bold text-[#3A2066] underline underline-offset-4 hover:text-[#17112D]";
  return href ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function PBack({ href, label = "Indietro", bg = "#EFE8FA" }: { href: string; label?: string; bg?: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex size-11 shrink-0 items-center justify-center rounded-full text-[18px] font-bold text-[#3A2066] no-underline"
      style={{ background: bg }}
    >
      <span aria-hidden="true">←</span>
    </Link>
  );
}

/** «BStudent Genitori»: con `chip` la scritta Genitori sta in una pillola (pagina del genitore) */
export function Brand({ chip = false, settings }: { chip?: boolean; settings?: { href: string; label: string } }) {
  return (
    <div className="flex items-center gap-3">
      <p className="text-[22px] font-extrabold text-[#17112D]">BStudent</p>
      {chip ? (
        <span className="rounded-full bg-[#E9E0F7] px-[13px] py-[7px] text-[14px] font-bold text-[#2A2140]">Genitori</span>
      ) : (
        <p className="text-[15px] font-bold text-[#3A2066]">Genitori</p>
      )}
      {settings && (
        <span className="-mr-2 ml-auto">
          <PLink href={settings.href}>{settings.label}</PLink>
        </span>
      )}
    </div>
  );
}

/**
 * La schermata del genitore: contenuto e bottoni in fondo, colonna da 560px.
 * `bg` cambia il fondo (lilla chiaro nel pagamento, rosa a fine beta, verde nell'invito).
 */
export function PScreen({ children, footer, bg = "#FFFFFF", className = "" }: { children: ReactNode; footer?: ReactNode; bg?: string; className?: string }) {
  return (
    <div className="min-h-dvh text-[#17112D]" style={{ background: bg }}>
      <div className={`mx-auto flex min-h-dvh w-full max-w-[560px] flex-col pb-7 ${className}`}>
        <div className="flex flex-1 flex-col">{children}</div>
        {footer && <div className="flex flex-col items-center gap-2.5 px-5 pt-5">{footer}</div>}
      </div>
    </div>
  );
}

export function PTitle({ children, size = 32, className = "" }: { children: ReactNode; size?: number; className?: string }) {
  return (
    <h1 className={`font-extrabold leading-[1.12] text-[#17112D] ${className}`} style={{ fontSize: size }}>
      {children}
    </h1>
  );
}

export function Field({
  id,
  label,
  type = "text",
  defaultValue,
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-bold text-[#17112D]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="h-[54px] w-full rounded-[16px] border-2 border-[#8C7DA0] bg-white px-4 text-[17px] text-[#17112D] outline-none placeholder:text-[#8C7DA0] focus-visible:border-[#3A2066]"
      />
    </div>
  );
}

export function GoogleButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#8C7DA0] bg-white px-6 text-[17px] font-bold text-[#17112D] no-underline hover:bg-[#f7f3fc]"
    >
      <b aria-hidden="true" className="text-[20px]">
        G
      </b>
      Continua con Google
    </Link>
  );
}

export function OrLine({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="h-px flex-1 bg-[#CDBDE6]" />
      <p className="text-[15px] text-[#5A5070]">{children}</p>
      <span aria-hidden="true" className="h-px flex-1 bg-[#CDBDE6]" />
    </div>
  );
}

/** La data come foglietto di calendario: GEN / 14 */
export function DateChip({ month, day }: { month: string; day: string }) {
  return (
    <div className="flex w-[58px] shrink-0 flex-col items-center gap-[3px] rounded-[14px] bg-[#F5F0E5] py-2.5 text-[#2A2140]">
      <p className="text-[13px] font-extrabold">{month}</p>
      <p className="text-[24px] font-extrabold leading-none">{day}</p>
    </div>
  );
}

/** Sofia, il disegno dei mockup (01, 22, 28) */
export function SofiaFace({ size = 390, className = "", bg = "#dccdf2" }: { size?: number; className?: string; bg?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" width={size} height={size} className={`block ${className}`}>
      <rect width="48" height="48" fill={bg} />
      <path d="M11 40V23a13 13 0 0 1 26 0v17z" fill="#4a2f2a" />
      <path d="M6 48c1-9 8-12 18-12s17 3 18 12z" fill="#f2b8cf" />
      <rect x="20" y="29" width="8" height="10" rx="4" fill="#eab99a" />
      <ellipse cx="24" cy="24" rx="8.5" ry="10" fill="#f5cdb0" />
      <path d="M15 22c0-9 5-11 9-11s9 2 9 11c-4-1-7-3-9-6-2 3-5 5-9 6z" fill="#4a2f2a" />
      <circle cx="21" cy="25" r="1.1" fill="#1a1230" />
      <circle cx="27" cy="25" r="1.1" fill="#1a1230" />
      <path d="M21 29q3 2.5 6 0" stroke="#1a1230" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Riga con emoji, etichetta, titolo e testo (Su cosa lavora, Cosa sa fare adesso) */
export function InfoRow({ emoji, label, title, text }: { emoji: string; label: string; title: string; text?: string }) {
  return (
    <div className="flex gap-4">
      <p aria-hidden="true" className="text-[26px] leading-none">
        {emoji}
      </p>
      <div className="flex flex-col gap-[3px]">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#5A5070]">{label}</p>
        <p className="text-[18px] font-bold leading-snug">{title}</p>
        {text && <p className="text-[16px] text-[#5A5070]">{text}</p>}
      </div>
    </div>
  );
}
