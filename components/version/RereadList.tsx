"use client";

import { useState } from "react";
import { LINE, LINE_NUMBER } from "@/components/flow/LinedSheet";
import { SENTENCES } from "@/lib/mvp/versionFlow";

/* Versione 4 · «Tocca la frase e sistemala»: ogni frase della traduzione si apre in un campo */

export function RereadList() {
  const [texts, setTexts] = useState(() => SENTENCES.map((s) => s.final));
  const [editing, setEditing] = useState<number | null>(null);
  return (
    <ol className="flex flex-col gap-10">
      {SENTENCES.map((s, i) => (
        <li key={s.n} className="mb-0! flex pr-5">
          <span className={LINE_NUMBER}>{s.n}</span>
          {editing === i ? (
            <textarea
              autoFocus
              aria-label={`Frase ${s.n}`}
              rows={3}
              value={texts[i]}
              onChange={(e) => setTexts((t) => t.map((x, j) => (j === i ? e.target.value : x)))}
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
              {texts[i]}
            </button>
          )}
        </li>
      ))}
    </ol>
  );
}
