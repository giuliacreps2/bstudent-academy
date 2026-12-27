/* =====================================================================
   Dati di esempio della Home (mockup/home, 27/12/2026), in un file solo.
   Il backend si collega dopo: per ora la card «I tuoi sticker» legge da qui.
   ===================================================================== */

export interface HomeSticker {
  /** Argomento o serie da cui arriva lo sticker */
  name: string;
  emoji: string;
  /** Già preso: si vede pieno. Altrimenti sagoma tratteggiata e il conto */
  taken: boolean;
  /** «Preso», «1 di 3», «2 di 6» */
  status: string;
  /** Da 0 a 1: la bustina a step al posto della sagoma (Diario · Home) */
  fill?: number;
}

export const HOME_STICKERS: HomeSticker[] = [
  { name: "Participio", emoji: "🦉", taken: true, status: "Preso" },
  { name: "Ablativo", emoji: "🏺", taken: false, status: "1 di 3" },
  { name: "Battaglie", emoji: "🛡️", taken: false, status: "2 di 6" },
];
