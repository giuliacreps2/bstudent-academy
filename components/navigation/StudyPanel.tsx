"use client";

import { BottomPanel, PanelItem } from "@/components/navigation/BottomPanel";
import { STUDY, isActive } from "@/components/navigation/navItems";

/** «Studia» sul telefono: pannello dal basso con le quattro voci del gruppo */
export function StudyPanel({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  return (
    <BottomPanel open={open} onClose={onClose} title={STUDY.title}>
      {STUDY.items.map((item) => (
        <PanelItem
          key={item.label}
          icon={item.icon}
          label={item.label}
          hint={item.hint}
          href={item.href}
          active={isActive(item, pathname)}
          onClick={onClose}
        />
      ))}
    </BottomPanel>
  );
}
