"use client";

import { ChevronLeft, ChevronRight, Lock, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SERIES, STUDY } from "@/components/navigation/navItems";
import { LOCKED_TEXT } from "@/components/journal/LockedPill";
import { HOME_INTERROGATION, HOME_VERSION } from "@/lib/mvp/home";
import type { HomeSeries, HomeStudyResume } from "@/types/home";

/* =====================================================================
   «Cosa vuoi fare?»: i quaderni della Home (home-computer-icone, home-telefono-icone, 28/12/2026).
   Un carosello su ogni schermo: si scorre col dito, col trackpad, da tastiera o con le frecce (da 768px).
   Se la colonna è larga almeno 700px si vedono 4 quaderni interi, altrimenti sono larghi 196px come sul telefono.
   Icone e indirizzi sono quelli della barra (navItems).
   ===================================================================== */

type Notebook = {
  title: string;
  icon: LucideIcon;
  href: string;
  subtitle: string;
  footer?: string;
  progress?: { done: number; total: number };
  /** Prova non attivata: si vede ma non si apre */
  locked?: boolean;
};

const RINGS = [32, 71, 110, 149, 188, 227];

function NotebookCover({ title, icon: Icon, href, subtitle, footer, progress, locked = false }: Notebook) {
  const cover = (
    <>
      {/* Le pagine che spuntano a destra e sotto */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-3.5 right-0 top-2 rounded-[8px_20px_16px_8px] bg-[repeating-linear-gradient(90deg,#dedbcd_0_2px,#b3b0a1_2px_3px)] shadow-j-paper"
      />
      <span className="absolute bottom-1.5 left-0 right-1.5 top-0 flex flex-col rounded-[8px_20px_20px_8px] bg-[#b79be0] bg-[linear-gradient(90deg,#8163ab_26px,transparent_26px)] pb-3.5 pl-[37px] pr-[11px] pt-4">
        <span className="relative flex min-h-[74px] flex-col rounded-[8px] bg-[#fffdf6] px-[9px] pb-2.5 pt-2.5">
          <span className="text-[16px] font-extrabold leading-[1.3]">{title}</span>
          {locked && <Lock role="img" aria-label="Chiuso" size={14} strokeWidth={2.75} className="absolute bottom-2 right-2" />}
          <span className="line-clamp-2 text-[15px] font-medium leading-5 text-j-ink-muted">{subtitle}</span>
        </span>
        <span aria-hidden="true" className="flex flex-1 items-center justify-center text-white">
          <Icon size={74} strokeWidth={1.5} />
        </span>
        <span className="flex min-h-[18px] flex-col gap-2 text-[14px] font-bold leading-[18px]">
          {footer}
          {progress && (
            <span aria-hidden="true" className="block h-[7px] overflow-hidden rounded-full bg-[#9b80c4]">
              <span
                className="block h-full rounded-full bg-j-ink"
                style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }}
              />
            </span>
          )}
        </span>
      </span>
      {RINGS.map((top) => (
        <span
          key={top}
          aria-hidden="true"
          className="absolute -left-[7px] h-[7px] w-[18px] rounded-full bg-[linear-gradient(#ffffff,#b9b5c6)]"
          style={{ top }}
        />
      ))}
    </>
  );
  const className = "relative block h-[274px] rounded-[8px_22px_22px_8px] text-j-ink";
  // Chiuso: tutto grigio e più spento. Il testo resta scuro su chiaro
  if (locked) return <div className={`${className} brightness-[.85] grayscale`}>{cover}</div>;
  return (
    <Link href={href} className={`${className} transition-transform hover:-translate-y-1 motion-reduce:transition-none`}>
      {cover}
    </Link>
  );
}

function notebooks(resume: HomeStudyResume | null, series: HomeSeries | null): Notebook[] {
  const [learn, version, interrogation, exercises] = STUDY.items;
  return [
    resume
      ? {
          title: learn.label,
          icon: learn.icon,
          href: resume.href,
          subtitle: resume.topic,
          footer: `${resume.pieceIndex} di ${resume.totalPieces}`,
          progress: { done: resume.pieceIndex, total: resume.totalPieces },
        }
      : { title: learn.label, icon: learn.icon, href: learn.href, subtitle: "Scegli un argomento" },
    { title: version.label, icon: version.icon, href: version.href, ...HOME_VERSION },
    { title: interrogation.label, icon: interrogation.icon, href: interrogation.href, ...HOME_INTERROGATION },
    series
      ? {
          title: SERIES.label,
          icon: SERIES.icon,
          href: series.href,
          subtitle: series.title,
          footer: `Episodio ${series.episode} di ${series.totalEpisodes}`,
          progress: { done: series.episode, total: series.totalEpisodes },
        }
      : { title: SERIES.label, icon: SERIES.icon, href: SERIES.href, subtitle: "La prima storia" },
    { title: exercises.label, icon: exercises.icon, href: exercises.href, subtitle: exercises.hint ?? "" },
  ];
}

/** Prova non attivata: chiusi tutti tranne Serie, di cui sono aperti i primi 3 episodi */
function lockAll(items: Notebook[]): Notebook[] {
  return items.map((n) =>
    n.title === SERIES.label
      ? { ...n, footer: "Primi 3 episodi", progress: undefined }
      : { ...n, locked: true, footer: LOCKED_TEXT, progress: undefined },
  );
}

export function JNotebooks({
  resume,
  series,
  locked,
}: {
  resume: HomeStudyResume | null;
  series: HomeSeries | null;
  locked: boolean;
}) {
  const items = notebooks(resume, series);
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft < 4;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 4;
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  // Una freccia sposta di quanti quaderni interi si vedono, meno uno
  const move = (direction: 1 | -1) => {
    const el = list.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    if (!el || !first || !second) return;
    const step = second.offsetLeft - first.offsetLeft;
    el.scrollBy({ left: direction * step * Math.max(1, Math.floor(el.clientWidth / step) - 1) });
  };

  const arrow = (direction: 1 | -1, label: string, off: boolean) => (
    // aria-disabled e non disabled: a fine corsa il focus resta sul bottone
    <button
      type="button"
      aria-label={label}
      aria-disabled={off}
      onClick={() => !off && move(direction)}
      className="flex size-11 items-center justify-center rounded-full bg-j-note text-j-on-night hover:bg-j-note-hover aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:bg-j-note"
    >
      {direction === 1 ? <ChevronRight aria-hidden="true" size={22} /> : <ChevronLeft aria-hidden="true" size={22} />}
    </button>
  );

  return (
    <section aria-labelledby="quaderni" className="@container flex min-w-0 flex-col gap-2 md:gap-1">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <h2 id="quaderni" className="text-[22px] font-extrabold leading-tight text-j-on-night">
          Cosa vuoi fare?
        </h2>
        <div className="hidden gap-2 md:flex">
          {arrow(-1, "Quaderni precedenti", edge.start)}
          {arrow(1, "Altri quaderni", edge.end)}
        </div>
      </div>
      {/* Il margine negativo lascia spazio ad anelli, ombre e contorno del focus */}
      <ul
        ref={list}
        className="-mx-4 flex snap-x scroll-pl-6 gap-5 overflow-x-auto scroll-smooth pb-8 pl-6 pr-4 pt-2 [scrollbar-width:none] motion-reduce:scroll-auto md:-mr-2.5 md:scroll-pl-4 md:pl-4 md:pr-2.5 -mb-8"
      >
        {(locked ? lockAll(items) : items).map((n) => (
          <li key={n.title} className="w-[196px] shrink-0 snap-start @min-[700px]:w-[calc((100cqw-60px)/4)]">
            <NotebookCover {...n} />
          </li>
        ))}
      </ul>
    </section>
  );
}
