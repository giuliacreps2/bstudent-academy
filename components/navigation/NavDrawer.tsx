"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useId } from "react";
import { CloseButton, Modal } from "@/components/journal/Modal";
import { LOCKED_TEXT } from "@/components/journal/LockedPill";
import { PanelItem } from "@/components/navigation/BottomPanel";
import { BACKPACK, HOME, ORGANIZE, SERIES, STUDY, isActive, type NavItem } from "@/components/navigation/navItems";
import { isTrialActive } from "@/lib/mvp/trial";

/* Il menu di ☰ nella barra in alto: le stesse voci della barra laterale, sopra la pagina */

const GROUPS: { title?: string; items: NavItem[] }[] = [{ items: [HOME] }, ORGANIZE, STUDY, { items: [SERIES] }, BACKPACK];

export function NavDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const id = useId();
  const pathname = usePathname();
  // Come in AppNav: prova non attivata, «Studia» si vede ma non si apre
  const studyLocked = !isTrialActive(useSearchParams().get("stato"));
  return (
    <Modal open={open} onClose={onClose} labelledBy={id} className="j-popup !h-full !w-full">
      <div className="pointer-events-none flex min-h-full">
        <nav aria-labelledby={id} className="pointer-events-auto w-[304px] max-w-[88%] border-r border-white/10 bg-j-night px-3 pb-6 pt-3">
          <div className="flex items-center justify-between gap-3 pl-3">
            <h2 id={id} className="text-[22px] font-extrabold">
              Menu
            </h2>
            <CloseButton label="Chiudi" onClick={onClose} />
          </div>
          {GROUPS.map(({ title, items }, i) => {
            const locked = title === STUDY.title && studyLocked;
            return (
              <div key={title ?? i} className="mt-2 border-t border-white/20 pt-2">
                {title && <p className="px-3 py-1 text-[12px] font-bold text-j-on-night-muted">{title}</p>}
                <ul className="flex flex-col gap-0.5">
                  {items.map((item) => (
                    <PanelItem
                      key={item.label}
                      icon={item.icon}
                      label={item.label}
                      hint={locked ? LOCKED_TEXT : item.hint}
                      href={item.href}
                      active={isActive(item, pathname)}
                      locked={locked}
                      compact
                      onClick={onClose}
                    />
                  ))}
                </ul>
              </div>
            );
          })}
        </nav>
      </div>
    </Modal>
  );
}
