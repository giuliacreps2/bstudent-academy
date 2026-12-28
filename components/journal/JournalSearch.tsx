"use client";

import { Search } from "lucide-react";
import { useRef, useState } from "react";

/* =====================================================================
   Ricerca della Home Journal (tavola 06): pillola tono su tono alta 48px.
   Per ora apre solo uno stato vuoto; la ricerca vera arriva dopo.
   TODO: collegare la ricerca di argomenti, regole e lezioni.
   ===================================================================== */

const PLACEHOLDER = "Cerca argomenti, regole, lezioni";

export function JSearch({ className = "" }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Cerca argomenti, regole e lezioni"
        onClick={() => dialog.current?.showModal()}
        className={`flex h-12 min-w-0 items-center gap-3 rounded-j-pill bg-j-note px-5 text-left text-[16px] text-j-on-night-muted hover:bg-j-note-solid ${className}`}
      >
        <Search aria-hidden="true" size={20} className="shrink-0" />
        <span className="truncate">{PLACEHOLDER}</span>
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
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-[12px] px-2 text-[15px] font-semibold text-j-tertiary underline underline-offset-4 hover:text-j-on-night"
            >
              Chiudi
            </button>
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
          <div className="rounded-j-note bg-j-note px-5 py-6 text-center" role="status">
            <p className="text-[28px]" aria-hidden="true">
              📓
            </p>
            <p className="mt-2 text-[17px] font-bold">{query ? `Ancora niente per «${query}»` : "Qui troverai argomenti, regole e lezioni"}</p>
            <p className="mt-1 text-[15px] text-j-on-night-muted">La ricerca arriva presto.</p>
          </div>
        </form>
      </dialog>
    </>
  );
}
