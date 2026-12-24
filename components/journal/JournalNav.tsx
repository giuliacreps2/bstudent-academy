"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BackpackDialog } from "@/components/journal/JournalBackpack";

/* =====================================================================
   Navigazione del kit «Journal»: guscio comune dell'area studente (components/journal/JournalShell).
   Home · Calendario · Studia (al centro) · Serie · Zaino (24/12/2026), con le emoji come
   icone e sempre l'etichetta. Sul telefono è la barra in basso; da 768px una striscia a
   sinistra con le stesse voci. «Zaino» apre lo stesso dialog della Home: Diario, Quaderno,
   «Io» (impostazioni), avatar, Admin (solo ADMIN) ed Esci.
   ===================================================================== */

type Item = { label: string; emoji: string; href: string; match?: string[]; exclude?: string[] };

// «Che cosa ha ripetuto di più la prof?» si apre dalla Home: resta attiva la Home
const HOME: Item = { label: "Home", emoji: "🏠", href: "/my/dashboard", match: ["/my/dashboard", "/my/study/last-topic"] };
const CALENDAR: Item = { label: "Calendario", emoji: "📅", href: "/my/calendar" };
const STUDY: Item = {
  label: "Studia",
  emoji: "📚",
  href: "/my/study",
  match: ["/my/study", "/my/lessons", "/my/courses", "/my/missions"],
  exclude: ["/my/study/last-topic"],
};
const SERIES: Item = { label: "Serie", emoji: "🎬", href: "/my/series" };
const ITEMS: Item[] = [HOME, CALENDAR, STUDY, SERIES];

/** Pagine che stanno nello zaino: tengono attiva la voce «Zaino» */
const BACKPACK_PATHS = ["/my/notebook", "/my/diary", "/my/account", "/my/character"];

const under = (pathname: string, p: string) => pathname === p || pathname.startsWith(`${p}/`);

/** Voce della barra: emoji su una nota se attiva, etichetta sempre visibile */
function NavItem({ item, active, center }: { item: Item; active: boolean; center?: boolean }) {
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-14 min-w-11 flex-1 flex-col items-center justify-center gap-1 rounded-j-note px-1 py-1.5 text-xs md:w-full md:flex-none ${
        active ? "font-bold text-j-on-night" : "text-j-on-night-muted hover:text-j-on-night"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex items-center justify-center rounded-j-pill text-[22px] leading-none ${
          center ? "h-9 w-14" : "h-8 w-12"
        } ${active ? "bg-j-note-solid" : center ? "bg-j-note" : ""}`}
      >
        {item.emoji}
      </span>
      <span>{item.label}</span>
    </Link>
  );
}

function BackpackButton({ active, open, onOpen }: { active: boolean; open: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      onClick={onOpen}
      className={`flex min-h-14 min-w-11 flex-1 flex-col items-center justify-center gap-1 rounded-j-note px-1 py-1.5 text-xs md:w-full md:flex-none ${
        active ? "font-bold text-j-on-night" : "text-j-on-night-muted hover:text-j-on-night"
      }`}
    >
      <span
        aria-hidden="true"
        className={`flex h-8 w-12 items-center justify-center rounded-j-pill text-[22px] leading-none ${active ? "bg-j-note-solid" : ""}`}
      >
        🎒
      </span>
      <span>Zaino</span>
    </button>
  );
}

export default function JournalNav({ firstName, showAdminLink = false }: { firstName: string; showAdminLink?: boolean }) {
  const pathname = usePathname();
  const [backpackOpen, setBackpackOpen] = useState(false);
  const backpack = (
    <BackpackButton
      active={BACKPACK_PATHS.some((p) => under(pathname, p))}
      open={backpackOpen}
      onOpen={() => setBackpackOpen(true)}
    />
  );
  const isActive = (item: Item) =>
    (item.match ?? [item.href]).some((p) => under(pathname, p)) && !(item.exclude ?? []).some((p) => under(pathname, p));

  return (
    <>
      {/* Telefono: barra in basso, Studia al centro */}
      <nav
        aria-label="Navigazione principale"
        className="fixed inset-x-0 bottom-0 z-40 flex items-stretch border-t border-white/10 bg-j-night px-1 pb-[env(safe-area-inset-bottom)] pt-1 md:hidden"
      >
        <NavItem item={HOME} active={isActive(HOME)} />
        <NavItem item={CALENDAR} active={isActive(CALENDAR)} />
        <NavItem item={STUDY} active={isActive(STUDY)} center />
        <NavItem item={SERIES} active={isActive(SERIES)} />
        {backpack}
      </nav>

      {/* Da 768px: striscia a sinistra */}
      <nav
        aria-label="Navigazione principale"
        className="fixed inset-y-0 left-0 z-40 hidden w-24 flex-col items-center gap-2 border-r border-white/10 bg-j-night px-2 py-6 md:flex"
      >
        {ITEMS.map((item) => (
          <NavItem key={item.href} item={item} active={isActive(item)} center={item === STUDY} />
        ))}
        {backpack}
      </nav>

      <BackpackDialog
        open={backpackOpen}
        onClose={() => setBackpackOpen(false)}
        firstName={firstName}
        showAdminLink={showAdminLink}
      />
    </>
  );
}
