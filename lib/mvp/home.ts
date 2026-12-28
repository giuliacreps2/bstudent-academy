/* =====================================================================
   Dati di esempio della Home (home-computer-icone e home-telefono-icone, 28/12/2026), in un file solo.
   Il backend si collega dopo: per ora i quaderni senza un'attività in corso e le bustine leggono da qui.
   ===================================================================== */

/** Copertine di Versione e Interrogazione: cosa trovi dentro e quanto è lungo */
export const HOME_VERSION = { subtitle: "Una versione nuova", footer: "3 frasi · 30 min" };
export const HOME_INTERROGATION = { subtitle: "La prof ti fa le domande", footer: "8 domande" };

export interface HomePacks {
  /** Bustine di figurine vinte e non ancora aperte */
  toOpen: number;
  /** Quanto manca alla prossima: «1 versione su 3»; null se non ha ancora cominciato */
  next: string | null;
}

export const HOME_PACKS: HomePacks = { toOpen: 2, next: "1 versione su 3" };
/** Primo accesso: ancora nessuna bustina, e nessun conto a zero */
export const HOME_FIRST_PACKS: HomePacks = { toOpen: 0, next: null };
