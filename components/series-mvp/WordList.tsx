"use client";

import Link from "next/link";
import { useState } from "react";
import { DarkCard } from "@/components/flow/Flow";
import { SERIES_ROUTES as R, WORDS } from "@/lib/mvp/serie";

/** Serie 7 · cerca tra le parole degli episodi; ▶ riporta al punto del video */
export function WordList() {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const groups = WORDS.groups
    .map((g) => ({ ...g, words: g.words.filter((w) => !needle || w.latin.includes(needle) || w.meaning.toLowerCase().includes(needle)) }))
    .filter((g) => g.words.length > 0);
  return (
    <>
      <label className="flex min-h-[56px] items-center gap-3 rounded-full bg-[#fff] px-5 text-j-ink">
        <span aria-hidden="true" className="text-[20px]">
          🔎
        </span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label={WORDS.search}
          placeholder={WORDS.search}
          className="min-w-0 flex-1 bg-transparent text-[18px] text-j-ink outline-none placeholder:text-j-ink-muted"
        />
      </label>
      {groups.map((g) => (
        <section key={g.title} aria-label={g.title} className="flex flex-col gap-2.5">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-muted-soft">{g.title}</p>
          <DarkCard className="rounded-[22px] py-1.5 pl-5 pr-3">
            <ul className="divide-y divide-j-hairline">
              {g.words.map((w) => (
                <li key={w.latin} className="flex items-center gap-3 py-3">
                  <div className="flex min-w-0 flex-1 flex-col gap-px">
                    <p lang="la" className="text-[21px] font-extrabold">
                      {w.latin}
                    </p>
                    <p className="text-[16px] text-j-muted-soft">{w.meaning}</p>
                  </div>
                  <Link
                    href={R.episode}
                    aria-label={`Rivedi ${w.latin} nel video`}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-j-control text-[15px] text-white no-underline hover:bg-j-control-hover"
                  >
                    ▶
                  </Link>
                </li>
              ))}
            </ul>
          </DarkCard>
        </section>
      ))}
      {groups.length === 0 && <p className="text-[16px] text-j-muted-soft">Nessuna parola trovata.</p>}
    </>
  );
}
