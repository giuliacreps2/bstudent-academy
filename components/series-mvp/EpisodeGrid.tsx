import Link from "next/link";
import { EPISODE_LABEL, SERIES_ROUTES as R, type Episode } from "@/lib/mvp/serie";

/* Le caselle degli episodi (Serie 1, 2c, 6, 6a e computer): visto ✓, da guardare ▶, bloccato 🔒.
   Il primo da guardare è bianco. Tra una fila e l'altra può stare una riga («Traduci 3 frasi per…»). */

const ICON = { seen: "✓", next: "▶", open: "▶", locked: "🔒" } as const;

export function EpisodeTile({ ep, big = false, href = R.episode }: { ep: Episode; big?: boolean; href?: string }) {
  const tone = big
    ? "bg-j-postit text-j-ink"
    : ep.state === "next"
      ? "bg-[#fff] text-j-night"
      : ep.state === "locked"
        ? "bg-j-control text-j-tertiary"
        : "bg-j-control text-white";
  return (
    <Link
      href={href}
      aria-label={`Episodio ${ep.n}: ${EPISODE_LABEL[ep.state]}`}
      className={`flex items-center justify-center gap-2 rounded-[18px] font-extrabold no-underline hover:outline hover:outline-2 hover:outline-white/40 ${
        big ? "h-[108px] text-[34px]" : "h-[60px] text-[19px]"
      } ${tone}`}
    >
      {ep.n}
      <span aria-hidden="true" className="text-[14px]">
        {ICON[ep.state]}
      </span>
    </Link>
  );
}

/** Tutta la griglia, a file di 3; `note` va sotto la fila `noteAfter` */
export function EpisodeGrid({ episodes, note, noteAfter }: { episodes: Episode[]; note?: string; noteAfter?: number }) {
  const rows: Episode[][] = [];
  for (let i = 0; i < episodes.length; i += 3) rows.push(episodes.slice(i, i + 3));
  return (
    <div className="flex flex-col gap-2.5">
      {rows.map((row, i) => (
        <div key={i} className="contents">
          <ul className="grid grid-cols-3 gap-2.5">
            {row.map((ep) => (
              <li key={ep.n}>
                <EpisodeTile ep={ep} />
              </li>
            ))}
          </ul>
          {note && noteAfter === i + 1 && <p className="py-1 text-center text-[15px] font-bold">{note}</p>}
        </div>
      ))}
    </div>
  );
}
