"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Avatar } from "@/components/journal/Avatar";
import { BackpackDialog } from "@/components/journal/JournalBackpack";

/* =====================================================================
   Navigazione del kit «Journal»: guscio comune dell'area studente (components/journal/JournalShell).
   Home · Calendario · Studia (al centro) · Serie · Zaino (24/12/2026), con le emoji come
   icone e sempre l'etichetta. Sul telefono è la barra in basso; da 768px una striscia a
   sinistra con le stesse voci. «Zaino» apre lo stesso dialog della Home: Diario, Quaderno,
   «Io» (impostazioni), avatar, Admin (solo ADMIN) ed Esci.
   Tablet e computer (mockup-tablet e mockup-computer, 27/12/2026): «Io» con il tondino della foto
   è una voce a sé sotto lo Zaino e «Impostazioni» sta in fondo; lo zaino non contiene «Io».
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
/** Da 768px «Io» è una voce a sé: queste pagine accendono «Io» e non lo zaino */
const ME_PATHS = ["/my/account", "/my/character"];
const SETTINGS: Item = { label: "Impostazioni", emoji: "⚙️", href: "/my/settings" };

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

/** «Io» su tablet e computer: il tondino con la foto al posto dell'emoji */
function MeItem({ active }: { active: boolean }) {
  return (
    <Link
      href="/my/account"
      aria-current={active ? "page" : undefined}
      className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-j-note px-1 py-1.5 text-xs ${
        active ? "font-bold text-j-on-night" : "text-j-on-night-muted hover:text-j-on-night"
      }`}
    >
      <span aria-hidden="true" className={`flex h-11 w-12 items-center justify-center rounded-j-pill ${active ? "bg-j-note-solid" : ""}`}>
        <Avatar size={40} border={false} />
      </span>
      <span>Io</span>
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
  const onMe = ME_PATHS.some((p) => under(pathname, p));
  const backpackButton = (active: boolean) => (
    <BackpackButton active={active} open={backpackOpen} onOpen={() => setBackpackOpen(true)} />
  );
  const inBackpack = BACKPACK_PATHS.some((p) => under(pathname, p));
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
        {backpackButton(inBackpack)}
      </nav>

      {/* Da 768px: striscia a sinistra */}
      <nav
        aria-label="Navigazione principale"
        className="fixed inset-y-0 left-0 z-40 hidden w-24 flex-col items-center gap-2 border-r border-white/10 bg-j-night px-2 py-6 md:flex"
      >
        {ITEMS.map((item) => (
          <NavItem key={item.href} item={item} active={isActive(item)} center={item === STUDY} />
        ))}
        {backpackButton(inBackpack && !onMe)}
        <MeItem active={onMe} />
        <div className="mt-auto w-full">
          <NavItem item={SETTINGS} active={isActive(SETTINGS)} />
        </div>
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
