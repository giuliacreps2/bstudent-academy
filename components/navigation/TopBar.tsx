"use client";

import { ArrowLeft, Menu } from "lucide-react";
import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { Brand } from "@/components/navigation/Brand";
import { NavDrawer } from "@/components/navigation/NavDrawer";
import { saveNavOpen, useNavOpen } from "@/hooks/useNavOpen";

/* =====================================================================
   Barra in alto alla maniera di YouTube (Giulia, 29/12/2026): ☰ e BStudent a sinistra, ricerca al centro, il resto a destra.
   Resta ferma mentre si scorre. È trasparente; quando la pagina ci passa sotto si sfoca, così le scritte si leggono.
   Per ora in Home, in /my/version con la freccia, BStudent e «Aa» in /my/version/regola, voto e griglia, con Esci, Pausa e il titolo in /my/version/traduce. In Home «Aa» sta nell'account e negli esercizi.
   ===================================================================== */

export const BAR_BUTTON = "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-j-control-hover";

function onScroll(listener: () => void) {
  window.addEventListener("scroll", listener, { passive: true });
  return () => window.removeEventListener("scroll", listener);
}

export function TopBar({
  menu,
  lead,
  backHref = "/my/dashboard",
  navOpen = false,
  search,
  below,
  children,
}: {
  /** ☰: «sidebar» allarga la barra a sinistra, solo da computer (sul telefono c'è la barra in basso); «drawer» apre il menu sopra la pagina; «back» al suo posto la freccia per tornare indietro (backHref) */
  menu?: "sidebar" | "drawer" | "back";
  /** Negli esercizi, al posto di ☰ e BStudent: Esci, Pausa e il titolo */
  lead?: ReactNode;
  backHref?: string;
  /** Barra laterale aperta all'arrivo (cookie NAV_COOKIE) */
  navOpen?: boolean;
  /** Al centro */
  search?: ReactNode;
  /** Una seconda riga, a tutta larghezza */
  below?: ReactNode;
  /** A destra: campanella, «Aa», bustina, account */
  children?: ReactNode;
}) {
  const [drawer, setDrawer] = useState(false);
  const sidebarOpen = useNavOpen(navOpen);
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 8, () => false);
  const icon = <Menu aria-hidden="true" size={24} strokeWidth={2.25} />;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-4 py-1.5 transition-colors duration-200 motion-reduce:transition-none md:py-3 md:pl-[18px] md:pr-8 ${
        // Negli esercizi sotto passa il foglio bianco: serve un fondo più scuro
        scrolled ? `${lead ? "bg-j-night/85" : "bg-j-night/55"} backdrop-blur-xl` : ""
      }`}
    >
      {/* relative: sul telefono i menu di «Aa» e campanella si agganciano qui e possono essere larghi quanto la barra */}
      <div className="relative flex min-h-[61px] items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_minmax(0,560px)_1fr] lg:gap-6">
        <div className="mr-auto flex min-w-0 items-center md:gap-3">
          {menu === "back" && (
            <Link href={backHref} aria-label="Indietro" className={`${BAR_BUTTON} max-md:-ml-3`}>
              <ArrowLeft aria-hidden="true" size={24} strokeWidth={2.25} />
            </Link>
          )}
          {menu === "sidebar" && (
            <button
              type="button"
              aria-label={sidebarOpen ? "Riduci la barra" : "Apri la barra"}
              aria-expanded={sidebarOpen}
              onClick={() => saveNavOpen(!sidebarOpen)}
              className={`${BAR_BUTTON} max-md:hidden`}
            >
              {icon}
            </button>
          )}
          {menu === "drawer" && (
            <button type="button" aria-label="Menu" aria-haspopup="dialog" onClick={() => setDrawer(true)} className={`${BAR_BUTTON} max-md:-ml-3`}>
              {icon}
            </button>
          )}
          {lead ?? <Brand />}
        </div>
        {/* Sul telefono la lente sta con gli altri tasti; da computer la ricerca è al centro */}
        <div className="flex justify-center">{search}</div>
        {/* md:relative: da qui in su il menu della campanella si aggancia ai tasti */}
        <div className="flex shrink-0 items-center justify-end gap-2 md:relative md:gap-5">{children}</div>
      </div>
      {below}
      {menu === "drawer" && <NavDrawer open={drawer} onClose={() => setDrawer(false)} />}
    </header>
  );
}
