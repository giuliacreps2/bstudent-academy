"use client";

import Link from "next/link";
import { ArrowRight, Lock, Search } from "lucide-react";
import { useRef, useState } from "react";
import { LOCKED_TEXT } from "@/components/journal/LockedPill";
import { CloseButton } from "@/components/journal/Modal";
import { LOCKED_CLASS } from "@/components/navigation/navItems";
import { GROUP_LABEL, searchTopics, studyTopicHref } from "@/lib/study";

/* =====================================================================
   Ricerca della Home Journal (tavola 06): pillola tono su tono alta 48px; sotto 1024px solo la lente.
   Per ora cerca solo gli argomenti, per nome. Con la prova non attivata si vedono, col lucchetto, ma non si aprono.
   TODO: regole e lezioni.
   ===================================================================== */

const PLACEHOLDER = "Cerca argomenti, regole, lezioni";

export function JSearch({ locked, className = "" }: { /** Prova non attivata */ locked: boolean; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const topics = searchTopics(query);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Cerca argomenti, regole e lezioni"
        onClick={() => dialog.current?.showModal()}
        className={`flex h-12 min-w-12 cursor-pointer items-center justify-center gap-3 rounded-j-pill bg-j-note text-left text-[16px] text-j-on-night hover:bg-j-note-solid lg:justify-start lg:px-5 lg:text-j-on-night-muted ${className}`}
      >
        <Search aria-hidden="true" size={20} className="shrink-0" />
        <span className="truncate max-lg:hidden">{PLACEHOLDER}</span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="ricerca-titolo"
        onClose={() => setQuery("")}
        className="j-search-dialog m-auto w-[min(560px,calc(100%-32px))] rounded-[28px] bg-j-note-solid p-0 text-j-on-night backdrop:bg-[rgba(10,7,24,0.7)]"
      >
        <form method="dialog" className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="ricerca-titolo" className="text-[20px] font-extrabold">
              Cerca
            </h2>
            <CloseButton label="Chiudi la ricerca" onClick={() => dialog.current?.close()} />
          </div>
          <label className="flex h-12 items-center gap-3 rounded-j-pill bg-j-note px-5 focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-white">
            <Search aria-hidden="true" size={20} className="shrink-0" />
            <span className="sr-only">Cerca argomenti, regole e lezioni</span>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={PLACEHOLDER}
              className="min-w-0 flex-1 bg-transparent text-[16px] text-j-on-night outline-none placeholder:text-j-on-night-muted"
            />
          </label>
          {topics.length > 0 && (
            <ul aria-label="Argomenti" className="-mr-2 flex max-h-[46dvh] flex-col gap-2 overflow-y-auto pr-2">
              {topics.map((t) => (
                <li key={t.slug}>
                  {locked ? (
                    <div className={`flex min-h-14 items-center justify-between gap-3 rounded-j-control bg-white/5 px-4 py-2 ${LOCKED_CLASS}`}>
                      <TopicText title={t.title} detail={LOCKED_TEXT} />
                      <Lock aria-hidden="true" size={18} strokeWidth={2.5} className="shrink-0" />
                    </div>
                  ) : (
                    <Link
                      href={studyTopicHref(t.slug)}
                      className="flex min-h-14 items-center justify-between gap-3 rounded-j-control bg-j-note px-4 py-2 hover:bg-j-note-hover focus-visible:-outline-offset-3"
                    >
                      <TopicText title={t.title} detail={GROUP_LABEL[t.group]} />
                      <ArrowRight aria-hidden="true" size={18} strokeWidth={2.5} className="shrink-0" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
          <p role="status" className="text-[15px] text-j-on-night-muted">
            {topics.length === 0 && <strong className="block text-[17px] text-j-on-night">Ancora niente per «{query}»</strong>}
            Per ora trovi gli argomenti. Regole e lezioni arrivano presto.
          </p>
        </form>
      </dialog>
    </>
  );
}

function TopicText({ title, detail }: { title: string; detail: string }) {
  return (
    <span className="min-w-0">
      <span className="block text-[16px] font-bold leading-tight">{title}</span>
      <span className="mt-0.5 block text-[14px] leading-tight opacity-90">{detail}</span>
    </span>
  );
}
