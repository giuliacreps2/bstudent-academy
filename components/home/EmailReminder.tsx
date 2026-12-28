"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { LINE_ACTION, LINE_CLASS } from "@/components/home/lineStyle";
import { requestEmailVerification } from "@/lib/auth";
import { closeUntilTomorrow } from "@/lib/homeAnswers";

// Promemoria «Conferma la tua email» (blueprint Percorsi e impegni §7.1): si può chiudere e rinviare.
// Chiusa, torna domani. closeValue null (anteprima con ?stato=): la chiusura non si ricorda.
export function EmailReminder({ closeValue }: { closeValue: string | null }) {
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
    <div className={LINE_CLASS}>
      <p role="status">
        {status === "sent"
          ? "Ti abbiamo scritto di nuovo: controlla anche lo spam."
          : status === "error"
            ? "Non siamo riusciti a inviarla. Riprova fra poco."
            : "Conferma la tua email."}
      </p>
      <div className="ml-auto flex items-center">
        {status !== "sent" && (
          <button
            type="button"
            onClick={resend}
            disabled={status === "sending"}
            aria-busy={status === "sending"}
            className={LINE_ACTION}
          >
            {status === "sending" ? "Invio…" : "Rinvia"}
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setClosed(true);
            if (closeValue) closeUntilTomorrow("email", closeValue);
          }}
          aria-label="Chiudi il promemoria"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-j-note-hover hover:text-j-on-night"
        >
          <X aria-hidden="true" size={18} />
        </button>
      </div>
    </div>
  );
}
