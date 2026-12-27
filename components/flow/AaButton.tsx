"use client";

/* =====================================================================
   Tasto «Aa» in alto a destra, solo dove c'è da leggere (DECISIONI, «Per tutta l'app»).
   Deve aprire le preferenze di lettura (hooks/userReadingPreferences.ts), ma il mockup
   del pannello manca: per ora il tasto c'è e non apre niente.
   TODO (DOMANDE.md): pannello «Aa» da disegnare con Giulia.
   ===================================================================== */

export function AaButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      aria-label="Leggibilità"
      onClick={onClick}
      className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-j-control px-3.5 text-[17px] font-bold text-j-on-night hover:bg-j-control-hover"
    >
      Aa
    </button>
  );
}
