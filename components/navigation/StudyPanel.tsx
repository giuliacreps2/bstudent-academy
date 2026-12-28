"use client";

import { LOCKED_TEXT } from "@/components/journal/LockedPill";
import { BottomPanel, PanelItem } from "@/components/navigation/BottomPanel";
import { STUDY, isActive } from "@/components/navigation/navItems";

/** «Studia» sul telefono: pannello dal basso con le quattro voci del gruppo */
export function StudyPanel({
  open,
  onClose,
  pathname,
  locked,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  /** Prova non attivata */
  locked: boolean;
}) {
  return (
    <BottomPanel open={open} onClose={onClose} title={STUDY.title}>
      {STUDY.items.map((item) => (
        <PanelItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          hint={locked ? LOCKED_TEXT : item.hint}
          locked={locked}
          href={item.href}
          active={isActive(item, pathname)}
          onClick={onClose}
        />
      ))}
    </BottomPanel>
  );
}
