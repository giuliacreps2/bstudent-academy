"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/lib/auth";

/* =====================================================================
   Navigazione del kit «Journal»: guscio comune dell'area studente (components/journal/JournalShell).
   Home · Palestra · Studia (al centro) · Quaderno · Io, con le emoji come icone
   e sempre l'etichetta. Sul telefono è la barra in basso; da 768px una striscia
   a sinistra con le stesse voci. «Io» apre: progressi, personaggio, impostazioni,
   Admin (solo ADMIN) ed Esci.
   ===================================================================== */

type Item = { label: string; emoji: string; href: string; match?: string[]; exclude?: string[] };

// «Che cosa ha ripetuto di più la prof?» si apre dalla Home: resta attiva la Home
const HOME: Item = { label: "Home", emoji: "🏠", href: "/my/dashboard", match: ["/my/dashboard", "/my/study/last-topic"] };
const GYM: Item = { label: "Palestra", emoji: "🏋️", href: "/my/exercises", match: ["/my/exercises"] };
const STUDY: Item = {
  label: "Studia",
  emoji: "📚",
  href: "/my/study",
  match: ["/my/study", "/my/lessons", "/my/courses", "/my/missions"],
  exclude: ["/my/study/last-topic"],
};
const NOTEBOOK: Item = { label: "Quaderno", emoji: "📓", href: "/my/notebook" };
const ITEMS: Item[] = [HOME, GYM, STUDY, NOTEBOOK];

const ME_LINKS = [
  { label: "I miei progressi", emoji: "📈", href: "/my/progress" },
  { label: "Il mio personaggio", emoji: "✨", href: "/my/character" },
  { label: "Impostazioni", emoji: "⚙️", href: "/my/account" },
  { label: "Calendario", emoji: "📅", href: "/my/calendar" },
];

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

function MeMenu({ pathname, showAdminLink, side }: { pathname: string; showAdminLink: boolean; side: "top" | "right" }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const active = ME_LINKS.some((l) => under(pathname, l.href));

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function exit() {
    setBusy(true);
    try {
      await logout();
    } finally {
      router.replace("/");
      router.refresh();
    }
  }

  const links = showAdminLink ? [...ME_LINKS, { label: "Admin", emoji: "🛠️", href: "/admin" }] : ME_LINKS;

  return (
    <div ref={ref} className="relative flex flex-1 md:w-full md:flex-none">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 rounded-j-note px-1 py-1.5 text-xs ${
          active || open ? "font-bold text-j-on-night" : "text-j-on-night-muted hover:text-j-on-night"
        }`}
      >
        <span
          aria-hidden="true"
          className={`flex h-8 w-12 items-center justify-center rounded-j-pill text-[22px] leading-none ${active ? "bg-j-note-solid" : ""}`}
        >
          🙂
        </span>
        <span>Io</span>
      </button>
      {open && (
        <div
          className={`absolute z-50 w-60 rounded-j-note bg-j-note-solid p-2 shadow-[0_12px_30px_rgba(0,0,0,0.45)] ${
            side === "top" ? "bottom-full right-0 mb-3" : "left-full top-0 ml-3"
          }`}
        >
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={under(pathname, l.href) ? "page" : undefined}
                  className="flex min-h-11 items-center gap-3 rounded-[14px] px-3 text-sm font-semibold text-j-on-night hover:bg-j-note"
                >
                  <span aria-hidden="true">{l.emoji}</span>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="mt-1 border-t border-white/10 pt-1">
              <button
                type="button"
                onClick={exit}
                disabled={busy}
                aria-busy={busy}
                className="flex min-h-11 w-full items-center gap-3 rounded-[14px] px-3 text-sm font-semibold text-j-tertiary hover:bg-j-note"
              >
                <span aria-hidden="true">👋</span>
                {busy ? "Esco…" : "Esci"}
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default function JournalNav({ showAdminLink = false }: { showAdminLink?: boolean }) {
  const pathname = usePathname();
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
        <NavItem item={GYM} active={isActive(GYM)} />
        <NavItem item={STUDY} active={isActive(STUDY)} center />
        <NavItem item={NOTEBOOK} active={isActive(NOTEBOOK)} />
        <MeMenu pathname={pathname} showAdminLink={showAdminLink} side="top" />
      </nav>

      {/* Da 768px: striscia a sinistra */}
      <nav
        aria-label="Navigazione principale"
        className="fixed inset-y-0 left-0 z-40 hidden w-24 flex-col items-center gap-2 border-r border-white/10 bg-j-night px-2 py-6 md:flex"
      >
        {ITEMS.map((item) => (
          <NavItem key={item.href} item={item} active={isActive(item)} center={item === STUDY} />
        ))}
        <MeMenu pathname={pathname} showAdminLink={showAdminLink} side="right" />
      </nav>
    </>
  );
}
