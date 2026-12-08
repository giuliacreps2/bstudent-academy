"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ComponentType, type SVGProps } from "react";
import {
  ArrowRightStartOnRectangleIcon,
  BoltIcon,
  BookOpenIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  HomeIcon,
  PencilSquareIcon,
  SparklesIcon,
  UserIcon,
  WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline";
import { logout } from "@/lib/auth";
import { StatChip } from "@/components/bs/StatChip";
import { rechargeTime } from "@/components/home/HomeHeader";
import type { HomeLives, HomeRhythm } from "@/types/home";

export type TopStats = { lives: HomeLives; rhythm: HomeRhythm; xp: number };

/* =====================================================================
   Navigazione dell'area studente (kit «BStudent Notte», wireframe Home 8/12/2026).
   - Da 768px: striscia a sinistra con Home · Calendario · Palestra · Studia · Quaderno · Io,
     in fondo Impostazioni (e Admin per chi ha il ruolo) ed Esci.
   - Telefono: due barre. In alto la casetta (Home) e Vite · Ritmo · XP; in basso
     Calendario · Palestra · Studia (al centro) · Quaderno · Io.
   - «Io» apre un sottomenu: I miei progressi, Il mio personaggio; sul telefono anche
     Impostazioni, Admin (solo ADMIN) ed Esci.
   Le etichette sono provvisorie: il microcopy si decide alla fine.
   TODO: rifinire le barre del telefono quando ci sono i suoi wireframe.
   ===================================================================== */

type Icon = ComponentType<SVGProps<SVGSVGElement>>;
type NavItem = { label: string; href: string; icon: Icon; match?: string[] };

const HOME: NavItem = { label: "Home", href: "/my/dashboard", icon: HomeIcon };
const CALENDAR: NavItem = { label: "Calendario", href: "/my/calendar", icon: CalendarDaysIcon };
const GYM: NavItem = { label: "Palestra", href: "/my/exercises", icon: BoltIcon };
const STUDY: NavItem = { label: "Studia", href: "/my/courses", icon: BookOpenIcon, match: ["/my/courses", "/my/lessons"] };
const NOTEBOOK: NavItem = { label: "Quaderno", href: "/my/notebook", icon: PencilSquareIcon };
const SETTINGS: NavItem = { label: "Impostazioni", href: "/my/account", icon: Cog6ToothIcon };

const ME_ITEMS: NavItem[] = [
  { label: "I miei progressi", href: "/my/progress", icon: ChartBarIcon },
  { label: "Il mio personaggio", href: "/my/character", icon: SparklesIcon },
];

const isActive = (pathname: string, item: NavItem) =>
  (item.match ?? [item.href]).some((p) => pathname === p || pathname.startsWith(`${p}/`));

const meActive = (pathname: string) => ME_ITEMS.some((item) => isActive(pathname, item));

/** Segno della voce attiva: l'unico altro punto con il gradiente d'azione */
function ActiveMark() {
  return <span aria-hidden="true" className="mt-0.5 h-[3px] w-5 rounded-full" style={{ background: "var(--gradient-action)" }} />;
}

function NavLink({ item, pathname, compact = false }: { item: NavItem; pathname: string; compact?: boolean }) {
  const active = isActive(pathname, item);
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={`flex min-h-12 flex-col items-center justify-center rounded-row px-1 py-1.5 text-xs font-semibold ${
        active ? "text-on-scene" : "text-on-scene-muted hover:text-on-scene"
      } ${compact ? "flex-1" : "w-full"}`}
    >
      <Icon aria-hidden="true" className="size-6" strokeWidth={2} />
      <span className="mt-0.5">{item.label}</span>
      {active ? <ActiveMark /> : <span aria-hidden="true" className="mt-0.5 h-[3px]" />}
    </Link>
  );
}

/** «Io» con il suo sottomenu; side: dove si apre il pannello */
function MeMenu({
  pathname,
  side,
  extra,
}: {
  pathname: string;
  side: "right" | "top";
  /** Sul telefono: Impostazioni, Admin ed Esci stanno qui */
  extra?: { showAdminLink: boolean; logout: { busy: boolean; run: () => void } };
}) {
  // Aperto solo sulla pagina dove lo si è aperto: cambiando pagina si chiude da sé
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const setOpen = (value: boolean | ((v: boolean) => boolean)) =>
    setOpenAt((prev) => {
      const next = typeof value === "function" ? value(prev === pathname) : value;
      return next ? pathname : null;
    });
  const ref = useRef<HTMLDivElement>(null);
  const active = meActive(pathname);

  // Si chiude anche cliccando fuori o con Esc
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpenAt(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const panel =
    side === "right"
      ? "left-full top-0 ml-3"
      : "bottom-full right-0 mb-3";

  return (
    <div ref={ref} className={`relative ${side === "top" ? "flex-1" : "w-full"}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`flex min-h-12 w-full flex-col items-center justify-center rounded-row px-1 py-1.5 text-xs font-semibold ${
          active ? "text-on-scene" : "text-on-scene-muted hover:text-on-scene"
        }`}
      >
        <UserIcon aria-hidden="true" className="size-6" strokeWidth={2} />
        <span className="mt-0.5">Io</span>
        {active ? <ActiveMark /> : <span aria-hidden="true" className="mt-0.5 h-[3px]" />}
      </button>
      {open && (
        <div className={`bs-paper absolute z-50 w-60 p-2 ${panel}`}>
          <ul className="flex flex-col gap-1">
            {[
              ...ME_ITEMS,
              ...(extra
                ? [
                    SETTINGS,
                    ...(extra.showAdminLink ? [{ label: "Admin", href: "/admin", icon: WrenchScrewdriverIcon }] : []),
                  ]
                : []),
            ].map((item) => {
              const Icon = item.icon;
              const current = isActive(pathname, item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`flex min-h-11 items-center gap-3 rounded-row px-3 text-sm font-bold ${
                      current ? "bg-today text-today-ink" : "text-ink hover:bg-paper-sunk"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {extra && (
              <li className="mt-1 border-t border-hairline pt-1">
                <button
                  type="button"
                  onClick={extra.logout.run}
                  disabled={extra.logout.busy}
                  aria-busy={extra.logout.busy}
                  className="flex min-h-11 w-full items-center gap-3 rounded-row px-3 text-sm font-bold text-ink hover:bg-paper-sunk"
                >
                  <ArrowRightStartOnRectangleIcon aria-hidden="true" className="size-5" strokeWidth={2} />
                  {extra.logout.busy ? "Esco…" : "Esci"}
                </button>
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

function useLogout() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function run() {
    setBusy(true);
    try {
      await logout();
    } finally {
      // Anche se il backend non risponde si esce dall'area riservata
      router.replace("/");
      router.refresh();
    }
  }
  return { busy, run };
}

export default function StudentNav({
  showAdminLink = false,
  stats,
}: {
  showAdminLink?: boolean;
  /** Vite · Ritmo · XP per la barra in alto del telefono (null se non disponibili) */
  stats: TopStats | null;
}) {
  const pathname = usePathname();
  const logoutState = useLogout();
  const { busy, run } = logoutState;
  const back = stats?.lives.rechargeAt ? rechargeTime(stats.lives) : null;

  return (
    <>
      {/* Tablet e desktop: striscia a sinistra */}
      <nav
        aria-label="Navigazione principale"
        className="fixed inset-y-0 left-0 z-40 hidden w-24 flex-col items-center gap-0.5 bg-nav px-2 py-4 md:flex"
      >
        <Link href={HOME.href} className="mb-2" aria-label="BStudent, vai alla Home">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo statico */}
          <img src="/Logo-BStudent-Home-1.webp" alt="" className="h-8 w-auto" />
        </Link>
        {[HOME, CALENDAR, GYM, STUDY, NOTEBOOK].map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} />
        ))}
        <MeMenu pathname={pathname} side="right" />

        <div className="mt-auto flex w-full flex-col items-center gap-1">
          {showAdminLink && (
            <NavLink item={{ label: "Admin", href: "/admin", icon: WrenchScrewdriverIcon }} pathname={pathname} />
          )}
          <NavLink item={SETTINGS} pathname={pathname} />
          <button
            type="button"
            onClick={run}
            disabled={busy}
            aria-busy={busy}
            className="flex min-h-12 w-full flex-col items-center justify-center rounded-row px-1 py-1.5 text-xs font-semibold text-on-scene-muted hover:text-on-scene"
          >
            <ArrowRightStartOnRectangleIcon aria-hidden="true" className="size-6" strokeWidth={2} />
            <span className="mt-0.5">{busy ? "Esco…" : "Esci"}</span>
          </button>
        </div>
      </nav>

      {/* Telefono: barra in alto con la casetta e Vite · Ritmo · XP */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between gap-2 bg-nav px-3 md:hidden">
        <Link
          href={HOME.href}
          aria-label="Home"
          aria-current={isActive(pathname, HOME) ? "page" : undefined}
          className="flex size-11 shrink-0 items-center justify-center rounded-row text-on-scene"
        >
          <HomeIcon aria-hidden="true" className="size-6" strokeWidth={2} />
        </Link>
        {stats && (
          <div className="flex min-w-0 items-center gap-1.5">
            <StatChip emphasis={stats.lives.lives === 0} compact>
              {stats.lives.lives === 0 && back ? `Vite 0 · ${back}` : `Vite ${stats.lives.lives}`}
            </StatChip>
            <StatChip compact>
              Ritmo {stats.rhythm.done} di {stats.rhythm.target}
            </StatChip>
            <StatChip compact>XP {stats.xp}</StatChip>
          </div>
        )}
      </header>

      {/* Telefono: barra in basso */}
      <nav
        aria-label="Navigazione principale"
        className="fixed inset-x-0 bottom-0 z-40 flex items-stretch bg-nav px-1 pb-[env(safe-area-inset-bottom)] md:hidden"
        style={{ boxShadow: "var(--shadow-nav)" }}
      >
        {[CALENDAR, GYM, STUDY, NOTEBOOK].map((item) => (
          <NavLink key={item.href} item={item} pathname={pathname} compact />
        ))}
        <MeMenu pathname={pathname} side="top" extra={{ showAdminLink, logout: logoutState }} />
      </nav>
    </>
  );
}
