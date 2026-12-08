"use client";

import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { requestEmailVerification } from "@/lib/auth";

// Promemoria «Conferma la tua email» (blueprint Percorsi e impegni §7.1): si può chiudere e rinviare.
// TODO: ricordare la chiusura fra le visite (oggi torna al prossimo caricamento).
export function EmailReminder() {
  const [closed, setClosed] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (closed) return null;

  async function resend() {
    setStatus("sending");
    try {
      await requestEmailVerification();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="bs-paper flex flex-wrap items-center justify-between gap-3 border-2 border-dashed border-control px-4 py-3">
      <p className="text-sm text-ink" role="status">
        {status === "sent"
          ? "Ti abbiamo scritto di nuovo: controlla anche lo spam."
          : status === "error"
            ? "Non siamo riusciti a inviarla. Riprova fra poco."
            : "Conferma la tua email: ti abbiamo scritto un messaggio."}
      </p>
      <div className="flex items-center gap-2">
        {status !== "sent" && (
          <button
            type="button"
            onClick={resend}
            disabled={status === "sending"}
            aria-busy={status === "sending"}
            className="min-h-11 px-2 text-sm font-bold text-accent underline underline-offset-4"
          >
            {status === "sending" ? "Invio…" : "Rinvia"}
          </button>
        )}
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label="Chiudi il promemoria"
          className="flex size-11 items-center justify-center rounded-row text-ink-muted hover:bg-paper-sunk"
        >
          <XMarkIcon aria-hidden="true" className="size-5" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
