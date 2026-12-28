"use client";

import Link from "next/link";
import { Backpack, GraduationCap, type LucideIcon } from "lucide-react";
import {
  BACKPACK,
  HOME,
  REVIEW,
  SERIES,
  STUDY,
  isActive,
  type NavItem,
} from "@/components/navigation/navItems";

/* Barra in basso, solo telefono: Home · Ripassa · Studia · Serie · Zaino.
   «Io» si apre dal tondino con la foto nella Home. */

const itemClass = (active: boolean) =>
  `flex min-h-14 min-w-11 flex-1 flex-col items-center justify-center gap-1 rounded-j-note py-1.5 text-xs focus-visible:-outline-offset-3 ${
    active ? "font-bold text-j-on-night" : "text-j-on-night-muted"
  }`;

function Content({ icon: Icon, label, active = false }: { icon: LucideIcon; label: string; active?: boolean }) {
  return (
    <>
      <span
        className={`relative flex h-8 w-13 items-center justify-center rounded-j-control text-j-on-night ${
          active ? "bg-j-note-solid" : ""
        }`}
      >
        <Icon size={24} strokeWidth={2} aria-hidden="true" />
      </span>
      <span>{label}</span>
    </>
  );
}

function BottomLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isActive(item, pathname);
  return (
    <Link href={item.href} aria-current={active ? "page" : undefined} className={itemClass(active)}>
      <Content icon={item.icon} label={item.label} active={active} />
    </Link>
  );
}

export function BottomNav({
  pathname,
  studyOpen,
  backpackOpen,
  onOpenStudy,
  onOpenBackpack,
}: {
  pathname: string;
  studyOpen: boolean;
  backpackOpen: boolean;
  onOpenStudy: () => void;
  onOpenBackpack: () => void;
}) {
  const inStudy = STUDY.items.some((item) => isActive(item, pathname));
  const inBackpack = BACKPACK.items.some((item) => isActive(item, pathname));

  return (
    <nav
      aria-label="Navigazione principale"
      className="fixed inset-x-0 bottom-0 z-40 flex items-stretch border-t border-white/10 bg-j-night px-1 pb-[env(safe-area-inset-bottom)] pt-1 md:hidden"
    >
      <BottomLink item={HOME} pathname={pathname} />
      <BottomLink item={REVIEW} pathname={pathname} />
      <button type="button" aria-haspopup="dialog" aria-expanded={studyOpen} onClick={onOpenStudy} className={itemClass(inStudy)}>
        <Content icon={GraduationCap} label="Studia" active={inStudy} />
      </button>
      <BottomLink item={SERIES} pathname={pathname} />
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={backpackOpen}
        onClick={onOpenBackpack}
        className={itemClass(inBackpack)}
      >
        <Content icon={Backpack} label="Zaino" active={inBackpack} />
      </button>
    </nav>
  );
}
