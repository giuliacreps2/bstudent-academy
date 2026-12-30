"use client";

import { useState } from "react";
import { LINE, LINE_NUMBER } from "@/components/flow/LinedSheet";
import { useVersionWork } from "@/components/version/VersionWork";
import { SENTENCES } from "@/lib/mvp/versionFlow";

/* Versione 4 · «Tocca la frase e sistemala»: ogni frase della traduzione si apre in un campo */

export function RereadList() {
  const { texts, editText } = useVersionWork();
  const [editing, setEditing] = useState<number | null>(null);
  return (
    <ol className="flex flex-col gap-10">
      {SENTENCES.map((s, i) => (
        <li key={s.n} className="mb-0! flex pr-5">
          <span className={LINE_NUMBER}>{s.n}</span>
          {editing === i ? (
            <textarea
              autoFocus
              placeholder="Scrivi qui"
              aria-label={`Frase ${s.n}`}
              rows={3}
              value={texts[i]}
              onChange={(e) => editText(i, e.target.value)}
              onBlur={() => setEditing(null)}
              className={`${LINE} block w-full resize-none rounded-[8px] bg-j-latin/40 pl-3 [field-sizing:content] [word-spacing:inherit]`}
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditing(i)}
              className={`${LINE} min-w-0 flex-1 cursor-pointer rounded-[8px] pl-3 text-left hover:bg-j-latin/40`}
            >
              <span className="sr-only">Sistema la frase {s.n}: </span>
              {/* Una frase lasciata in bianco si può ancora scrivere */}
              {texts[i].trim() ? texts[i] : <span className="text-j-ink-muted">Scrivi qui</span>}
            </button>
          )}
        </li>
      ))}
    </ol>
  );
}
