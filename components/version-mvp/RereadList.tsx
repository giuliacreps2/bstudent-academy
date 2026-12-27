"use client";

import { useState } from "react";
import { SENTENCES } from "@/lib/mvp/versione";

/* Versione 4 · «Tocca la frase e sistemala»: ogni frase della traduzione si apre in un campo */

export function RereadList() {
  const [texts, setTexts] = useState(() => SENTENCES.map((s) => s.final));
  const [editing, setEditing] = useState<number | null>(null);
  return (
    <ol className="flex flex-col gap-3.5">
      {SENTENCES.map((s, i) => (
        <li key={s.n} className="flex items-baseline gap-2.5">
          <span className="w-3.5 shrink-0 text-[14px] font-extrabold text-j-ink-muted">{s.n}</span>
          {editing === i ? (
            <textarea
              autoFocus
              aria-label={`Frase ${s.n}`}
              rows={4}
              value={texts[i]}
              onChange={(e) => setTexts((t) => t.map((x, j) => (j === i ? e.target.value : x)))}
              onBlur={() => setEditing(null)}
              className="w-full resize-none rounded-j-control border-2 border-j-latin-ink bg-[#fff] px-3 py-2 text-[18px] leading-[1.4] text-j-ink"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditing(i)}
              className="-mx-1 rounded-[8px] px-1 text-left text-[18px] leading-[1.45] hover:bg-j-paper-sunk"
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
