"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { LINE_ACTION } from "@/components/home/lineStyle";
import { requestEmailVerification } from "@/lib/auth";
import { closeUntilTomorrow } from "@/lib/homeAnswers";

// Notifica «Conferma la tua email» (blueprint Percorsi e impegni §7.1): si può chiudere e rinviare.
// Chiusa, torna domani. closeValue null (anteprima con ?stato=): la chiusura non si ricorda.
export function EmailReminder({
  closeValue,
  onAct,
  onClose,
}: {
  closeValue: string | null;
  /** Ha chiesto di rimandarla */
  onAct: () => void;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function resend() {
    onAct();
    setStatus("sending");
    try {
      await requestEmailVerification();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <p role="status" className="py-1">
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
            if (closeValue) closeUntilTomorrow("email", closeValue);
            onClose();
          }}
          aria-label="Chiudi il promemoria"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-j-note-hover hover:text-j-on-night"
        >
          <X aria-hidden="true" size={18} />
        </button>
      </div>
    </>
  );
}
