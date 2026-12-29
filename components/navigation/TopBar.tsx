"use client";

import { Menu } from "lucide-react";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Brand } from "@/components/navigation/Brand";
import { NavDrawer } from "@/components/navigation/NavDrawer";
import { saveNavOpen, useNavOpen } from "@/hooks/useNavOpen";

/* =====================================================================
   Barra in alto alla maniera di YouTube (Giulia, 29/12/2026): ☰ e BStudent a sinistra, ricerca al centro, il resto a destra.
   Resta ferma mentre si scorre. È trasparente; quando la pagina ci passa sotto si sfoca, così le scritte si leggono.
   Per ora in Home, in /my/version e in /my/version/video. «Aa» solo in Versione; altrove sta nell'account e negli esercizi.
   ===================================================================== */

const MENU_BUTTON = "size-12 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-j-control-hover";

function onScroll(listener: () => void) {
  window.addEventListener("scroll", listener, { passive: true });
  return () => window.removeEventListener("scroll", listener);
}

export function TopBar({
  menu,
  navOpen = false,
  search,
  children,
}: {
  /** ☰: «sidebar» allarga la barra a sinistra, solo da computer (sul telefono c'è la barra in basso); «drawer» apre il menu sopra la pagina */
  menu: "sidebar" | "drawer";
  /** Barra laterale aperta all'arrivo (cookie NAV_COOKIE) */
  navOpen?: boolean;
  search?: ReactNode;
  /** A destra: campanella, «Aa», bustina, account */
  children: ReactNode;
}) {
  const [drawer, setDrawer] = useState(false);
  const sidebarOpen = useNavOpen(navOpen);
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 8, () => false);
  const icon = <Menu aria-hidden="true" size={24} strokeWidth={2.25} />;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 py-1.5 transition-colors duration-200 motion-reduce:transition-none md:py-3 md:pl-[18px] md:pr-8 ${
        scrolled ? "bg-j-night/55 backdrop-blur-xl" : ""
      }`}
    >
      {/* relative: sul telefono i menu di «Aa» e campanella si agganciano qui e possono essere larghi quanto la barra */}
      <div className="relative flex min-h-[61px] items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_minmax(0,560px)_1fr] lg:gap-6">
        <div className="mr-auto flex items-center md:gap-3">
          {menu === "sidebar" ? (
            <button
              type="button"
              aria-label={sidebarOpen ? "Riduci la barra" : "Apri la barra"}
              aria-expanded={sidebarOpen}
              onClick={() => saveNavOpen(!sidebarOpen)}
              className={`${MENU_BUTTON} hidden md:flex`}
            >
              {icon}
            </button>
          ) : (
            <button type="button" aria-label="Menu" aria-haspopup="dialog" onClick={() => setDrawer(true)} className={`${MENU_BUTTON} flex max-md:-ml-3`}>
              {icon}
            </button>
          )}
          <Brand />
        </div>
        {/* Sul telefono la lente sta con gli altri tasti; da computer la ricerca è al centro */}
        <div className="flex justify-center">{search}</div>
        {/* md:relative: da qui in su il menu della campanella si aggancia ai tasti */}
        <div className="flex shrink-0 items-center justify-end gap-2 md:relative md:gap-5">{children}</div>
      </div>
      {menu === "drawer" && <NavDrawer open={drawer} onClose={() => setDrawer(false)} />}
    </header>
  );
}
