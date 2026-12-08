"use client";

import { useState } from "react";
import { containsAny } from "@/lib/study";
import { ErrorLoop } from "@/components/version/ErrorLoop";
import { LATIN_CLASS } from "@/components/study/RichText";
import type { StudyVersion, VersionRow } from "@/types/study";

type RowState = "right" | "review" | "retry";

/**
 * Traduzione riga per riga (wireframe Ripasso05). Ogni riga ha il suo campo e uno stato:
 * giusta, da rivedere («Rivediamola», apre il giro sull'errore) o da fare.
 * Si controlla una riga alla volta; «Salta per ora» passa alla successiva.
 * Correzione finta nel browser. TODO (backend): correzione dal server.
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
  const [skipped, setSkipped] = useState<number[]>([]);
  const [reviewing, setReviewing] = useState<number | null>(null);

  const stateOf = (n: number): RowState | null => (rightRows.includes(n) ? "right" : (states[n] ?? null));
  const open = version.rows.filter((r) => !rightRows.includes(r.n));
  // La riga da controllare: la prima che manca, saltando quelle in revisione (si sistemano nel giro sull'errore)
  const pending = open.filter((r) => states[r.n] !== "review");
  const current = pending.find((r) => !skipped.includes(r.n)) ?? pending[0] ?? null;
  const reviewRow = version.rows.find((r) => r.n === reviewing && r.typicalError) as
    | (VersionRow & { typicalError: NonNullable<VersionRow["typicalError"]> })
    | undefined;

  const setReview = (n: number | null) => {
    setReviewing(n);
    onReviewChange(n !== null);
  };

  const check = (row: VersionRow) => {
    const text = answers[row.n] ?? "";
    if (containsAny(text, row.accepted)) {
      onRight(row.n);
      setSkipped((s) => s.filter((x) => x !== row.n));
      return;
    }
    if (row.typicalError && containsAny(text, row.typicalError.contains)) {
      setStates((s) => ({ ...s, [row.n]: "review" }));
      setReview(row.n);
      return;
    }
    setStates((s) => ({ ...s, [row.n]: "retry" }));
  };

  const skip = (row: VersionRow) => {
    const rest = pending.filter((r) => r.n !== row.n);
    // Saltate tutte: si ricomincia dalla prima che manca
    setSkipped((s) => (rest.every((r) => s.includes(r.n)) ? [row.n] : [...s, row.n]));
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-display text-[32px] font-extrabold leading-[40px] text-on-scene">{version.title}</h1>
          <button type="button" onClick={onReadContext} className="text-base font-bold text-on-scene underline underline-offset-4">
            Rileggi il contesto
          </button>
        </div>

        <ol className="flex flex-col gap-6">
          {version.rows.map((row) => {
            const state = stateOf(row.n);
            const isCurrent = current?.n === row.n;
            return (
              <li key={row.n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 gap-y-2 sm:grid-cols-[2rem_minmax(0,1fr)_9rem]">
                <span className="pt-1 text-base text-on-scene-muted">{row.n}</span>
                <p className={`${LATIN_CLASS} text-[24px] leading-8 text-on-scene`} lang="la">
                  {row.latin}
                </p>
                <span className="hidden sm:block" />
                <span />
                <input
                  aria-label={`Traduzione della riga ${row.n}`}
                  value={answers[row.n] ?? ""}
                  onChange={(e) => {
                    onAnswer(row.n, e.target.value);
                    if (state === "retry") setStates((s) => ({ ...s, [row.n]: undefined }));
                  }}
                  readOnly={state === "right"}
                  placeholder="Scrivi qui la tua traduzione"
                  className={`h-14 w-full rounded-control border-2 bg-paper px-4 text-base text-ink placeholder:text-ink-muted ${
                    state === "review" || isCurrent ? "border-accent" : state === "right" ? "border-ink" : "border-control"
                  }`}
                />
                <span className="col-start-2 flex items-center sm:col-start-3">
                  {state === "right" && <span className="font-bold text-on-scene">✓ Giusta</span>}
                  {state === "review" && (
                    <button type="button" onClick={() => setReview(row.n)} className="font-bold text-on-scene underline underline-offset-4">
                      Rivediamola
                    </button>
                  )}
                  {state === "retry" && <span className="text-base text-on-scene">Non ancora: riprova</span>}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap gap-4 pt-4">
          {current ? (
            <>
              <button type="button" onClick={() => check(current)} disabled={!(answers[current.n] ?? "").trim()} className="bs-btn-primary">
                Controlla la riga {current.n}
              </button>
              <button
                type="button"
                onClick={() => skip(current)}
                className="bs-btn-secondary h-14 border-on-scene px-6 text-base text-on-scene hover:bg-paper/10"
              >
                Salta per ora
              </button>
            </>
          ) : open.length === 0 ? (
            finish
          ) : (
            <p className="text-base text-on-scene">Manca la riga da rivedere: sistemala con il giro a destra.</p>
          )}
        </div>
      </div>

      <div>
        {reviewRow && (
          <ErrorLoop
            key={reviewRow.n}
            row={reviewRow}
            exercisesHref={exercisesHref}
            onDone={(text) => {
              if (text.trim()) onAnswer(reviewRow.n, text);
              onRight(reviewRow.n);
              setReview(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
