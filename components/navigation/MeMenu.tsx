"use client";

import { LogOut, Sparkles, UserRound, Wrench } from "lucide-react";
import { usePathname } from "next/navigation";
import { PanelItem } from "@/components/navigation/BottomPanel";
import { ME, isActive } from "@/components/navigation/navItems";
import { useLogout } from "@/hooks/useLogout";

/** Le voci di «Io», uguali nel pannello del telefono e nel menu da 768px */
export function MeItems({
  showAdminLink,
  onSelect,
  compact = false,
}: {
  showAdminLink: boolean;
  onSelect: () => void;
  compact?: boolean;
}) {
  const pathname = usePathname();
  const { busy, exit } = useLogout();
  return (
    <>
      <PanelItem
        icon={UserRound}
        label="Il tuo account"
        hint="Profilo, sicurezza, notifiche e privacy"
        href={ME.href}
        active={isActive({ href: ME.href }, pathname)}
        compact={compact}
        onClick={onSelect}
      />
      <PanelItem
        icon={Sparkles}
        label="Avatar"
        hint="Il tuo personaggio"
        href="/my/character"
        active={isActive({ href: "/my/character" }, pathname)}
        compact={compact}
        onClick={onSelect}
      />
      {showAdminLink && <PanelItem icon={Wrench} label="Admin" href="/admin" compact={compact} onClick={onSelect} />}
      <PanelItem icon={LogOut} label={busy ? "Esco…" : "Esci"} disabled={busy} compact={compact} onClick={exit} />
    </>
  );
}

/** Il menu «Io» da 768px. La posizione la dà chi lo usa, con className */
export function MeMenu({
  id,
  showAdminLink,
  onClose,
  className,
}: {
  id: string;
  showAdminLink: boolean;
  onClose: () => void;
  className: string;
}) {
  return (
    <ul
      id={id}
      aria-label={ME.label}
      className={`flex w-80 flex-col gap-1 rounded-j-note border border-white/20 bg-j-night p-2 shadow-j-paper ${className}`}
    >
      <MeItems showAdminLink={showAdminLink} onSelect={onClose} compact />
    </ul>
  );
}
