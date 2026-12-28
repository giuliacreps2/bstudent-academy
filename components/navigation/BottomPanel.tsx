"use client";

import Link from "next/link";
import { Lock, type LucideIcon } from "lucide-react";
import { useId, type ReactNode } from "react";
import { CloseButton, Modal } from "@/components/journal/Modal";
import { LOCKED_CLASS } from "@/components/navigation/navItems";

/* Pannello che sale dal basso sul telefono, con una lista di voci: «Studia» e «Io» */

export function BottomPanel({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Una o più PanelItem */
  children: ReactNode;
}) {
  const id = useId();
  return (
    <Modal open={open} onClose={onClose} labelledBy={id}>
      <div className="pointer-events-none flex min-h-full flex-col justify-end">
        <div className="j-rise pointer-events-auto mx-auto w-full max-w-[560px] rounded-t-j-sheet border-t border-white/20 bg-j-night px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h2 id={id} className="text-[24px] font-extrabold leading-tight">
              {title}
            </h2>
            <CloseButton label="Chiudi" onClick={onClose} />
          </div>
          <ul className="flex flex-col gap-2">{children}</ul>
        </div>
      </div>
    </Modal>
  );
}

/** Voce del pannello: link con href, altrimenti bottone */
export function PanelItem({
  icon: Icon,
  label,
  hint,
  href,
  active = false,
  disabled = false,
  locked = false,
  compact = false,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  hint?: string;
  href?: string;
  active?: boolean;
  disabled?: boolean;
  /** Si vede ma non si apre, col lucchetto */
  locked?: boolean;
  /** Righe più basse, per i menu da 768px */
  compact?: boolean;
  onClick: () => void;
}) {
  const className = `flex w-full cursor-pointer items-center text-left ${
    compact ? "min-h-12 gap-3 rounded-j-control px-3 py-1.5" : "min-h-16 gap-4 rounded-j-note px-4 py-2"
  } ${active ? "bg-j-control-hover" : compact ? "hover:bg-j-note-solid" : "bg-j-note-solid hover:bg-j-note-solid-hover"}`;
  const content = (
    <>
      <Icon size={compact ? 20 : 26} strokeWidth={2} aria-hidden="true" className="shrink-0" />
      <span className="flex flex-col">
        <span className={`font-bold leading-tight ${compact ? "text-[15px]" : "text-[17px]"}`}>{label}</span>
        {hint && <span className={`${locked ? "" : "text-j-on-night-muted"} ${compact ? "text-[13px]" : "text-[14px]"}`}>{hint}</span>}
      </span>
      {locked && <Lock aria-hidden="true" size={18} strokeWidth={2.5} className="ml-auto shrink-0" />}
    </>
  );
  if (locked) {
    return (
      <li>
        <div className={`flex min-h-16 items-center gap-4 rounded-j-note bg-white/5 px-4 py-2 ${LOCKED_CLASS}`}>{content}</div>
      </li>
    );
  }
  return (
    <li>
      {href ? (
        <Link href={href} onClick={onClick} aria-current={active ? "page" : undefined} className={className}>
          {content}
        </Link>
      ) : (
        <button type="button" onClick={onClick} disabled={disabled} aria-busy={disabled} className={className}>
          {content}
        </button>
      )}
    </li>
  );
}
