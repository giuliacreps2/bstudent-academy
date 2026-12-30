"use client";

import Link from "next/link";
import { Lock, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useEffect, useId, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import { Avatar } from "@/components/journal/Avatar";
import {
  BACKPACK,
  HOME,
  LOCKED_CLASS,
  ME,
  ORGANIZE,
  SERIES,
  SETTINGS,
  STUDY,
  isActive,
  type NavGroup,
  type NavItem,
  type NavPlaceholder,
} from "@/components/navigation/navItems";
import { LOCKED_TEXT } from "@/components/journal/LockedPill";
import { MeMenu } from "@/components/navigation/MeMenu";
import { useDismiss } from "@/hooks/useDismiss";
import { saveNavOpen, useNavOpen } from "@/hooks/useNavOpen";

/* =====================================================================
   Barra laterale, da 768px.
   - Ridotta (84px): solo icone. Col cursore o da tastiera il blocco si allarga SOPRA la pagina e
     mostra nomi e spiegazioni; al tocco lo apre il nome del gruppo. Esc o un tocco fuori lo chiudono.
   - Aperta (304px): nomi e spiegazioni sempre visibili, la pagina si sposta (JournalShell legge data-open).
   In Home, in Versione e in «E adesso» (UNDER_BAR) sta sotto la barra in alto, la comanda ☰ e ha il fondo scuro (FADE), che tiene insieme le icone.
   Nelle altre pagine è senza fondo.
   Altezza: le righe si stringono con lo spazio (--nav-row, da 48 a 28px), così le voci ci stanno senza
   scorrere. Conto fisso di 121px: 3 titoli da 20, 5 linee da 9, 16 di margine; poi 13 righe.
   Sotto i 485px (telefono in orizzontale, zoom forte) la barra scorre.
   ===================================================================== */

const ROW_HEIGHT = "[--nav-row:clamp(28px,calc((100cqh-121px)/13),48px)]";

const ROW =
  "mx-4 flex h-(--nav-row) w-[calc(100%-2rem)] items-center rounded-j-control text-left text-j-on-night focus-visible:-outline-offset-3";

/** Il fondo scuro sotto la barra in alto e la sua linea a destra: in alto nascono dal nulla, così non c'è spigolo con la barra sopra */
const FADE =
  "bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.1)_220px),linear-gradient(to_bottom,transparent,var(--j-night)_220px)] bg-[length:1px_100%,100%_100%] bg-[position:right_top,left_top] bg-no-repeat";

/** Le pagine con la barra in alto (TopBar menu="sidebar"): lì la barra laterale sta sotto e la apre e la riduce ☰ */
const UNDER_BAR: string[] = [HOME.href, "/my/version", "/my/version/adesso"];

const ICON = { size: 20, strokeWidth: 2, "aria-hidden": true } as const;

/** Contenuto di una riga: icona sempre nello stesso punto, testo visibile solo a blocco aperto */
function RowContent({
  icon,
  label,
  hint,
  still = false,
  locked = false,
  shown,
}: {
  icon: ReactNode;
  label: string;
  hint?: string;
  still?: boolean;
  locked?: boolean;
  shown: boolean;
}) {
  return (
    <>
      <span className={`relative flex w-13 shrink-0 items-center justify-center ${still ? "opacity-60" : ""}`}>
        {icon}
        {locked && (
          <Lock aria-hidden="true" size={11} strokeWidth={3} className="absolute left-[33px] top-1/2 box-content rounded-full bg-j-night p-0.5" />
        )}
      </span>
      <span
        className={`flex flex-col whitespace-nowrap pr-4 transition-opacity duration-150 motion-reduce:transition-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-[14px] font-bold leading-4">{label}</span>
        {hint && <span className={`text-[12px] leading-[14px] ${locked ? "" : "text-j-on-night-muted"}`}>{hint}</span>}
      </span>
    </>
  );
}

function Row({
  item,
  pathname,
  locked = false,
  shown,
  onNavigate,
}: {
  item: NavItem | NavPlaceholder;
  pathname: string;
  locked?: boolean;
  shown: boolean;
  onNavigate: () => void;
}) {
  const Icon = item.icon;
  if (locked) {
    return (
      <div className={`${ROW} cursor-default ${LOCKED_CLASS}`}>
        <RowContent icon={<Icon {...ICON} />} label={item.label} hint={LOCKED_TEXT} locked shown={shown} />
      </div>
    );
  }
  const content = <RowContent icon={<Icon {...ICON} />} label={item.label} hint={item.hint} still={!item.href} shown={shown} />;
  if (!item.href) return <div className={`${ROW} cursor-default`}>{content}</div>;

  const active = isActive(item, pathname);
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`${ROW} ${active ? "bg-j-note-solid" : "hover:bg-j-note-hover"}`}
    >
      {content}
    </Link>
  );
}

function Divider() {
  return <div aria-hidden="true" className="mx-5.5 my-1 h-px shrink-0 bg-white/20" />;
}

export function SideNav({
  pathname,
  studyLocked,
  firstName,
  showAdminLink,
  initialOpen,
}: {
  pathname: string;
  studyLocked: boolean;
  firstName: string;
  showAdminLink: boolean;
  initialOpen: boolean;
}) {
  const baseId = useId();
  const navRef = useRef<HTMLElement>(null);
  const lastPointer = useRef("");
  const open = useNavOpen(initialOpen);
  const underBar = UNDER_BAR.includes(pathname);
  /** Blocco allargato sopra la pagina, a barra ridotta */
  const [peek, setPeek] = useState<string | null>(null);
  const closePeek = () => setPeek(null);
  const [meOpen, setMeOpen] = useState(false);
  const closeMe = () => setMeOpen(false);
  const meRef = useDismiss<HTMLDivElement>(meOpen, closeMe);

  useEffect(() => {
    if (!peek) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPeek(null);
    };
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setPeek(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [peek]);

  function toggle() {
    saveNavOpen(!open);
    setPeek(null);
  }

  /** Un blocco della barra: un gruppo o una voce sola. Si allarga senza cambiare altezza. */
  function block(key: string, children: (shown: boolean) => ReactNode) {
    const peeking = !open && !meOpen && peek === key;
    return (
      <div
        // Il dito non ha il passaggio del cursore: al tocco apre solo il nome del gruppo
        onPointerEnter={(e: PointerEvent) => {
          if (e.pointerType !== "touch") setPeek(key);
        }}
        onPointerLeave={(e: PointerEvent) => {
          if (e.pointerType !== "touch") setPeek(null);
        }}
        onFocus={(e: FocusEvent<HTMLElement>) => {
          if (e.target.matches(":focus-visible")) setPeek(key);
        }}
        onBlur={(e: FocusEvent<HTMLElement>) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setPeek((p) => (p === key ? null : p));
        }}
        className={
          peeking
            ? "relative z-10 w-max min-w-full rounded-r-j-note bg-j-night shadow-[8px_0_24px_rgba(0,0,0,0.45)]"
            : "w-full overflow-clip"
        }
      >
        {children(open || peeking)}
      </div>
    );
  }

  const single = (item: NavItem | NavPlaceholder) =>
    block(item.label, (shown) => <Row item={item} pathname={pathname} shown={shown} onNavigate={closePeek} />);

  const group = ({ title, items }: NavGroup, locked = false) => {
    const titleId = `${baseId}-${title}`;
    const titleClass = "flex h-5 items-center text-[11px] font-bold text-j-on-night-muted";
    return block(title, (shown) => (
      <>
        {open ? (
          <p id={titleId} className={`${titleClass} pl-7.5`}>
            {title}
          </p>
        ) : (
          <button
            id={titleId}
            type="button"
            aria-expanded={shown}
            onPointerDown={(e) => {
              lastPointer.current = e.pointerType;
            }}
            onClick={(e) => {
              // Col mouse il gruppo è già aperto dal passaggio; detail 0 = tastiera
              if (e.detail !== 0 && lastPointer.current !== "touch") return;
              setPeek(shown ? null : title);
            }}
            // L'area che si tocca arriva fino alla linea sopra
            className={`${titleClass} relative w-21 justify-center before:absolute before:inset-x-0 before:-top-1 before:bottom-0 focus-visible:-outline-offset-3`}
          >
            {title}
          </button>
        )}
        <ul aria-labelledby={titleId}>
          {items.map((item) => (
            <li key={item.label}>
              <Row item={item} pathname={pathname} locked={locked} shown={shown} onNavigate={closePeek} />
            </li>
          ))}
        </ul>
      </>
    ));
  };

  const onMe = isActive(ME, pathname);
  const ToggleIcon = open ? PanelLeftClose : PanelLeftOpen;

  return (
    <nav
      ref={navRef}
      aria-label="Navigazione principale"
      data-open={open}
      className={`peer/nav fixed bottom-0 left-0 z-40 hidden transition-[width] duration-200 [container-type:size] motion-reduce:transition-none md:block ${
        open ? "w-76" : "w-21"
      } ${underBar ? `top-[85px] ${FADE}` : "top-0"}`}
    >
      <div
        className={`flex h-full flex-col py-2 *:shrink-0 [@container_(max-height:484px)]:overflow-y-auto [@container_(max-height:484px)]:overflow-x-hidden ${ROW_HEIGHT}`}
      >
        {single(HOME)}
        <Divider />
        {group(ORGANIZE)}
        <Divider />
        {group(STUDY, studyLocked)}
        <Divider />
        {single(SERIES)}
        <Divider />
        {group(BACKPACK)}
        <Divider />
        {/* «Io» apre la sua lista accanto alla barra */}
        <div ref={meRef} className="relative">
          {block(ME.label, (shown) => (
            <button
              type="button"
              aria-expanded={meOpen}
              aria-controls={`${baseId}-io`}
              onClick={() => setMeOpen(!meOpen)}
              className={`${ROW} cursor-pointer ${
                onMe || meOpen ? "bg-j-note-solid" : "hover:bg-j-note-hover"
              }`}
            >
              <RowContent
                icon={<Avatar size={24} border={false} initial={firstName} />}
                label={ME.label}
                shown={shown}
              />
            </button>
          ))}
          {meOpen && (
            <MeMenu
              id={`${baseId}-io`}
              showAdminLink={showAdminLink}
              onClose={closeMe}
              // Se la barra scorre taglierebbe il menu: lì si ancora allo schermo
              className={`absolute bottom-0 left-full z-20 ml-2 [@container_(max-height:484px)]:fixed [@container_(max-height:484px)]:bottom-2 ${
                open ? "[@container_(max-height:484px)]:left-76" : "[@container_(max-height:484px)]:left-21"
              }`}
            />
          )}
        </div>

        <div className="mt-auto">
          {!underBar &&
            block("toggle", (shown) => (
              <button type="button" onClick={toggle} className={`${ROW} cursor-pointer hover:bg-j-note-hover`}>
                <RowContent icon={<ToggleIcon {...ICON} />} label={open ? "Riduci la barra" : "Apri la barra"} shown={shown} />
              </button>
            ))}
          {single(SETTINGS)}
        </div>
      </div>
    </nav>
  );
}
