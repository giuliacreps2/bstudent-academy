"use client";

import { Lock, Search } from "lucide-react";
import { useRef, useState } from "react";
import { CloseButton } from "@/components/journal/Modal";
import { LOCKED_CLASS } from "@/components/navigation/navItems";
import { searchAuthors } from "@/lib/mvp/version";

/* =====================================================================
   Ricerca della Versione: gli autori, non gli argomenti. Stessa grafica della ricerca della Home (journal/JournalSearch).
   Sotto 1024px si vede solo la lente, come in Home. Gli autori hanno sempre il lucchetto e «Presto»: si vedono ma non si aprono.
   TODO (backend): docs/backend-versione.md
   ===================================================================== */

const LABEL = "Cerca un autore";

export function AuthorSearch({ className = "" }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const authors = searchAuthors(query);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${LABEL}, presto`}
        onClick={() => dialog.current?.showModal()}
        className={`flex h-12 min-w-12 cursor-pointer items-center justify-center gap-3 rounded-j-pill bg-j-note text-left text-[16px] ${LOCKED_CLASS} hover:bg-j-note-solid lg:justify-start lg:px-5 ${className}`}
      >
        <Search aria-hidden="true" size={20} className="shrink-0" />
        <span className="truncate max-lg:hidden">{LABEL}</span>
        <span className="ml-auto flex shrink-0 items-center gap-2 text-[15px] font-bold max-lg:hidden">
          <Lock aria-hidden="true" size={16} strokeWidth={2.5} /> Presto
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="ricerca-autore"
        onClose={() => setQuery("")}
        className="j-search-dialog m-auto w-[min(560px,calc(100%-32px))] rounded-[28px] bg-j-note-solid p-0 text-j-on-night backdrop:bg-[rgba(10,7,24,0.7)]"
      >
        <form method="dialog" className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 id="ricerca-autore" className="text-[20px] font-extrabold">
              {LABEL}
            </h2>
            <CloseButton label="Chiudi la ricerca" onClick={() => dialog.current?.close()} />
          </div>
          <label className="flex h-12 items-center gap-3 rounded-j-pill bg-j-note px-5 focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-white">
            <Search aria-hidden="true" size={20} className="shrink-0" />
            <span className="sr-only">{LABEL}</span>
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-[16px] text-j-on-night outline-none"
            />
          </label>
          {authors.length > 0 && (
            <ul aria-label="Autori" className="-mr-2 flex max-h-[46dvh] flex-col gap-2 overflow-y-auto pr-2">
              {authors.map((author) => (
                <li key={author} className={`flex min-h-14 items-center justify-between gap-3 rounded-j-control bg-white/5 px-4 py-2 ${LOCKED_CLASS}`}>
                  <span className="min-w-0">
                    <span className="block text-[16px] font-bold leading-tight">{author}</span>
                    <span className="mt-0.5 block text-[14px] leading-tight opacity-90">Presto</span>
                  </span>
                  <Lock aria-hidden="true" size={18} strokeWidth={2.5} className="shrink-0" />
                </li>
              ))}
            </ul>
          )}
          <p role="status" className="text-[17px] font-bold empty:hidden">
            {authors.length === 0 && `Ancora niente per «${query}»`}
          </p>
        </form>
      </dialog>
    </>
  );
}
