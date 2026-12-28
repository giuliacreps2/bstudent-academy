/* =====================================================================
   Dati di esempio della Home (home-computer-icone e home-telefono-icone, 28/12/2026), in un file solo.
   Il backend si collega dopo: per ora i quaderni senza un'attività in corso e le bustine leggono da qui.
   ===================================================================== */

/** Copertine di Versione e Interrogazione: cosa trovi dentro e quanto è lungo */
export const HOME_VERSION = { subtitle: "Una versione nuova", footer: "3 frasi · 30 min" };
export const HOME_INTERROGATION = { subtitle: "La prof ti fa le domande", footer: "8 domande" };

export interface HomeSticker {
  id: string;
  emoji: string;
  /** Con l'articolo: «il tempio» */
  name: string;
}

/** Le bustine e la collezione. Quelle strappate adesso le aggiunge lib/homePacks */
export interface HomePacks {
  id: string;
  /** Bustine vinte e non ancora aperte: per ognuna, lo sticker che c'è dentro */
  toOpen: HomeSticker[];
  /** Versioni fatte per la prossima bustina, su total */
  done: number;
  total: number;
  /** Sticker già trovati, l'ultimo in fondo */
  found: HomeSticker[];
}

const TEMPLE: HomeSticker = { id: "tempio", emoji: "🏛️", name: "il tempio" };
const WOLF: HomeSticker = { id: "lupa", emoji: "🐺", name: "la lupa" };
const FOUND: HomeSticker[] = [
  { id: "stella", emoji: "⭐", name: "la stella" },
  { id: "scudo", emoji: "🛡️", name: "lo scudo" },
  { id: "anfora", emoji: "🏺", name: "l'anfora" },
  { id: "aquila", emoji: "🦅", name: "l'aquila" },
  { id: "civetta", emoji: "🦉", name: "la civetta" },
];

export const HOME_PACKS: HomePacks = { id: "due", toOpen: [TEMPLE, WOLF], done: 1, total: 3, found: FOUND };
export const HOME_ONE_PACK: HomePacks = { ...HOME_PACKS, id: "una", toOpen: [TEMPLE] };
export const HOME_FILLING_PACK: HomePacks = { ...HOME_PACKS, id: "riempimento", toOpen: [] };
/** Primo accesso: ancora niente */
export const HOME_FIRST_PACKS: HomePacks = { id: "primo", toOpen: [], done: 0, total: 3, found: [] };
