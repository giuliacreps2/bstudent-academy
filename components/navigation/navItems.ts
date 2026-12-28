import {
  BookMarked,
  BookOpen,
  CalendarDays,
  Clapperboard,
  Dumbbell,
  House,
  Mic,
  NotebookTabs,
  PenLine,
  Settings,
  Target,
  type LucideIcon,
} from "lucide-react";

/* =====================================================================
   Le voci della navigazione dell'area studente: un elenco solo per barra laterale,
   barra in basso e pannello «Studia».
   ===================================================================== */

export type NavItem = {
  label: string;
  icon: LucideIcon;
  /** Spiegazione accanto al nome (solo le voci dei gruppi) */
  hint?: string;
  href: string;
  /** Percorsi che accendono la voce, se non basta href */
  match?: string[];
  /** Percorsi sotto `match` che non la accendono */
  exclude?: string[];
};

/** Prova non attivata: chiuso tutto il gruppo «Studia» (navigation/AppNav) */
export const LOCKED_CLASS = "!text-[#a5a2ae]";

/** Voce ferma: si vede ma non si clicca */
export type NavPlaceholder = Omit<NavItem, "href"> & { href?: undefined };

export type NavGroup = { title: string; items: NavItem[] };

// «Che cosa ha ripetuto di più la prof?» si apre dalla Home: resta attiva la Home
export const HOME: NavItem = {
  label: "Home",
  icon: House,
  href: "/my/dashboard",
  match: ["/my/dashboard", "/my/study/last-topic"],
};

export const REVIEW: NavItem = { label: "Ripassa", icon: Target, hint: "Ti prepari a una verifica", href: "/my/review" };

export const ORGANIZE: NavGroup = {
  title: "Organizza",
  items: [
    { label: "Calendario", icon: CalendarDays, hint: "Verifiche e ripassi, giorno per giorno", href: "/my/calendar" },
    REVIEW,
  ],
};

export const STUDY: NavGroup = {
  title: "Studia",
  items: [
    {
      label: "Impara",
      icon: BookOpen,
      hint: "Un argomento spiegato con calma",
      href: "/my/study",
      match: ["/my/study", "/my/lessons"],
      exclude: ["/my/study/last-topic"],
    },
    { label: "Versione", icon: PenLine, hint: "Ne traduci una con il timer", href: "/my/version" },
    { label: "Interrogazione", icon: Mic, hint: "La prof ti fa le domande", href: "/my/interrogation" },
    { label: "Esercizi", icon: Dumbbell, hint: "Solo pratica, senza lezione", href: "/my/exercises" },
  ],
};

export const SERIES: NavItem = { label: "Serie", icon: Clapperboard, href: "/my/series" };

export const BACKPACK: NavGroup = {
  title: "Zaino",
  items: [
    { label: "Diario", icon: BookMarked, hint: "La copertina e i tuoi sticker", href: "/my/diary" },
    { label: "Appunti", icon: NotebookTabs, hint: "Le lezioni che hai già fatto", href: "/my/notebook" },
  ],
};

/** «Io»: al posto dell'icona c'è il tondino con la foto; apre una lista (MeMenu) */
export const ME = { label: "Io", href: "/my/account", match: ["/my/account", "/my/character"] };

// Ferma per ora: /my/settings è un segnaposto. Quando c'è la pagina vera, qui torna NavItem con href: "/my/settings"
export const SETTINGS: NavPlaceholder = { label: "Impostazioni", icon: Settings };

const under = (pathname: string, path: string) => pathname === path || pathname.startsWith(`${path}/`);

export function isActive(item: Pick<NavItem, "href" | "match" | "exclude">, pathname: string): boolean {
  return (
    (item.match ?? [item.href]).some((p) => under(pathname, p)) && !(item.exclude ?? []).some((p) => under(pathname, p))
  );
}
