"use client";

import { useEffect, useState } from "react";
import { containsAny } from "@/lib/study";
import { ErrorLoop } from "@/components/version/ErrorLoop";
import { LATIN_CLASS } from "@/components/study/RichText";
import { Button } from "@/components/journal/Button";
import { Sheet } from "@/components/journal/Sheet";
import type { StudyVersion, VersionRow } from "@/types/study";

type RowState = "right" | "review" | "retry";

function clock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** Timer che va avanti e si può nascondere (tavola 04). Solo nel browser, non si salva. */
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <button
      type="button"
      onClick={() => setHidden((h) => !h)}
      aria-pressed={hidden}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-j-pill px-3 text-[15px] font-bold tabular-nums text-j-on-night hover:bg-white/10"
    >
      <span aria-hidden="true">⏱</span>
      {hidden ? "Mostra il tempo" : <span aria-label={`Tempo: ${clock(seconds)}. Nascondi il tempo`}>{clock(seconds)}</span>}
    </button>
  );
}

/**
 * Versione · Foglio protocollo (kit Journal, tavola 04). Ogni frase numerata e sotto una riga vuota
 * dove si scrive. In alto una striscia tono nota con la frase latina corrente: toccandola si riapre
 * la fotocopia. Toccando la riga vuota compare lì l'aiuto, in blu (niente finestre, niente «Bloccato?»).
 * La correzione è a fine sessione, in rosso sulle stesse righe; se c'è l'errore tipico si apre il giro
 * sull'errore come prima. Correzione finta nel browser. TODO (backend): correzione dal server.
 */
export function VersionTranslation({
  version,
  answers,
  rightRows,
  onAnswer,
  onRight,
  onReadContext,
  onReviewChange,
  exercisesHref,
  finish,
}: {
  version: StudyVersion;
  answers: Record<number, string>;
  rightRows: number[];
  onAnswer: (n: number, text: string) => void;
  onRight: (n: number) => void;
  onReadContext: () => void;
  onReviewChange: (open: boolean) => void;
  exercisesHref: string;
  /** Bottone alla fine, quando tutte le righe sono giuste */
  finish: React.ReactNode;
}) {
  const [states, setStates] = useState<Record<number, RowState | undefined>>({});
  const [focused, setFocused] = useState<number | null>(null);
  // Righe su cui l'aiuto è stato aperto toccandole: resta finché la riga è vuota
  const [helpOpen, setHelpOpen] = useState<number[]>([]);
  const [reviewing, setReviewing] = useState<number | null>(null);

  const stateOf = (n: number): RowState | null => (rightRows.includes(n) ? "right" : (states[n] ?? null));
  const open = version.rows.filter((r) => !rightRows.includes(r.n));
  const current = version.rows.find((r) => r.n === focused) ?? open[0] ?? version.rows[version.rows.length - 1];
  const toCorrect = open.filter((r) => (answers[r.n] ?? "").trim() && states[r.n] !== "review");
  const reviewRow = version.rows.find((r) => r.n === reviewing && r.typicalError) as
    | (VersionRow & { typicalError: NonNullable<VersionRow["typicalError"]> })
    | undefined;

  const setReview = (n: number | null) => {
    setReviewing(n);
    onReviewChange(n !== null);
  };

  // Correzione di fine sessione: tutte le righe scritte insieme
  const correct = () => {
    const next: Record<number, RowState | undefined> = { ...states };
    let firstReview: number | null = null;
    for (const row of toCorrect) {
      const text = answers[row.n] ?? "";
      if (containsAny(text, row.accepted)) {
        onRight(row.n);
        next[row.n] = undefined;
      } else if (row.typicalError && containsAny(text, row.typicalError.contains)) {
        next[row.n] = "review";
        firstReview ??= row.n;
      } else {
        next[row.n] = "retry";
      }
    }
    setStates(next);
    if (firstReview !== null) setReview(firstReview);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Striscia in alto: frase corrente; toccandola si riapre la fotocopia */}
      <div className="sticky top-0 z-20 -mx-4 flex items-center gap-2 bg-j-night/95 px-4 py-2 backdrop-blur md:mx-0 md:rounded-j-note md:bg-transparent md:p-0 md:backdrop-blur-none">
        <button
          type="button"
          onClick={onReadContext}
          className="flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-j-note bg-j-note-solid px-4 py-2 text-left hover:bg-j-note-solid-hover"
        >
          <span aria-hidden="true" className="text-[20px]">
            📄
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted">
              Frase {current.n} · tocca per la fotocopia
            </span>
            <span className={`${LATIN_CLASS} truncate text-[18px] text-j-on-night`} lang="la">
              {current.latin}
            </span>
          </span>
        </button>
        <Timer />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Sheet variant="protocol" as="article" labelledBy="versione-titolo" className="flex min-w-0 flex-col">
          <h1 id="versione-titolo" className="text-[22px] font-extrabold leading-9">
            {version.title}
          </h1>
          <ol className="flex flex-col">
            {version.rows.map((row) => {
              const state = stateOf(row.n);
              const text = answers[row.n] ?? "";
              const showHelp = helpOpen.includes(row.n) && !text.trim() && row.help && state !== "right";
              return (
                <li key={row.n} className="flex flex-col">
                  <p className={`${LATIN_CLASS} text-[19px] leading-9`} lang="la">
                    <span className="mr-2 font-sans text-[14px] font-extrabold text-j-ink-muted">{row.n}</span>
                    {row.latin}
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      aria-label={`Traduzione della frase ${row.n}`}
                      aria-describedby={showHelp ? `aiuto-${row.n}` : state ? `correzione-${row.n}` : undefined}
                      value={text}
                      onFocus={() => {
                        setFocused(row.n);
                        setHelpOpen((h) => (h.includes(row.n) ? h : [...h, row.n]));
                      }}
                      onChange={(e) => {
                        onAnswer(row.n, e.target.value);
                        if (state === "retry") setStates((s) => ({ ...s, [row.n]: undefined }));
                      }}
                      readOnly={state === "right"}
                      className={`h-9 min-w-0 flex-1 bg-transparent text-[17px] text-j-ink outline-none focus-visible:bg-j-highlight/40 ${
                        state === "retry" || state === "review" ? "line-through decoration-j-correction decoration-2" : ""
                      }`}
                    />
                    {state === "right" && (
                      <span id={`correzione-${row.n}`} className="text-[17px] font-extrabold text-j-correction">
                        ✓<span className="sr-only"> giusta</span>
                      </span>
                    )}
                  </div>
                  {showHelp && (
                    <p id={`aiuto-${row.n}`} className="text-[16px] leading-9 text-j-help">
                      <span aria-hidden="true">✏️ </span>
                      {row.help}
                    </p>
                  )}
                  {state === "retry" && (
                    <p id={`correzione-${row.n}`} className="text-[16px] leading-9 text-j-correction">
                      Non ancora: rileggi la frase e riscrivila.
                    </p>
                  )}
                  {state === "review" && (
                    <p id={`correzione-${row.n}`} className="text-[16px] leading-9 text-j-correction">
                      Quasi: c’è un {row.typicalError?.term}.{" "}
                      <button type="button" onClick={() => setReview(row.n)} className="min-h-9 font-bold underline underline-offset-4">
                        Rivediamola
                      </button>
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="flex flex-wrap items-center gap-4 pt-6">
            {open.length === 0 ? (
              finish
            ) : (
              <Button surface="paper" size="lg" onClick={correct} disabled={toCorrect.length === 0}>
                Correggi
              </Button>
            )}
            {open.length > 0 && (
              <p className="text-[15px] text-j-ink-muted">
                {rightRows.length} di {version.rows.length} giuste
              </p>
            )}
          </div>
        </Sheet>

        <div>
          {reviewRow && (
            <ErrorLoop
              key={reviewRow.n}
              row={reviewRow}
              exercisesHref={exercisesHref}
              onDone={(t) => {
                if (t.trim()) onAnswer(reviewRow.n, t);
                onRight(reviewRow.n);
                setStates((s) => ({ ...s, [reviewRow.n]: undefined }));
                setReview(null);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
