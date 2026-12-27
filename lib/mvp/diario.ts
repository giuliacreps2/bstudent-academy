/* =====================================================================
   Diario (flusso 04, mockup/diario): dati di esempio, tutti qui. Testi copiati dai mockup del 27/12/2026.
   La bustina arriva sempre alla fine e premia lo studio vero. Alcuni sticker sono d'oro.
   ===================================================================== */

const D = "/my/diary";
export const DIARY_ROUTES = {
  home: D,
  cover: `${D}/copertina`,
  pack: `${D}/bustina`,
  tearing: `${D}/strappo`,
  out: `${D}/uscito`,
  gold: `${D}/oro`,
  double: `${D}/doppia`,
  edit: `${D}/cambia`,
  dashboard: "/my/dashboard",
  // TODO (DOMANDE.md): «Prossima bustina» nel mockup porta a Studia
  study: "/my/study",
} as const;

/** I colori della copertina: nome, colore, dorso, scuro (bordo chiaro) */
export const COVER_COLORS = [
  { name: "Rosa", color: "#F1B9D2", spine: "#C97FA4" },
  { name: "Azzurro", color: "#BFE6F7", spine: "#8DBFD6" },
  { name: "Verde menta", color: "#BDEBD3", spine: "#86C2A3" },
  { name: "Lilla", color: "#B79BE0", spine: "#8C6EBB" },
  { name: "Arancione", color: "#F0A77F", spine: "#C77B52" },
  { name: "Blu", color: "#2E3F7A", spine: "#1F2C5A" },
  { name: "Nero", color: "#0B0A0F", spine: "#2B2833", dark: true },
  { name: "Verde militare", color: "#4B5A34", spine: "#354024", dark: true },
  { name: "Blu notte", color: "#0E1C3F", spine: "#25386B", dark: true },
] as const;
export type CoverColor = (typeof COVER_COLORS)[number];

export const NAME = "Sofia";

export const COVER = {
  title: "Scegli la copertina del tuo diario",
  colors: "Colore della copertina",
  label: "Nome sulla copertina",
  cta: "È il mio diario →",
  later: "Lo faccio dopo",
  owner: "Diario di",
};

/** Uno sticker sulla copertina: posizione in % della copertina, grandezza in % della larghezza */
export type PlacedSticker = { id: string; emoji: string; name: string; x: number; y: number; size: number };

/** Diario 8: la copertina con 4 sticker */
export const DIARY_STICKERS: PlacedSticker[] = [
  { id: "a", emoji: "🦉", name: "il gufo", x: 30, y: 17, size: 23 },
  { id: "b", emoji: "🌸", name: "il fiore", x: 77, y: 18, size: 17 },
  { id: "c", emoji: "⭐", name: "la stella", x: 30, y: 79, size: 18 },
  { id: "d", emoji: "🐺", name: "il lupo", x: 76, y: 78, size: 21 },
];

export const PACKS = {
  title: "Diario",
  question: "Quale apri per prima?",
  count: "Hai 2 bustine",
  packs: [
    { palette: "holo" as const, label: "Apri la bustina viola e gialla" },
    { palette: "mint" as const, label: "Apri la bustina verde e azzurra" },
  ],
  diary: { title: "Il tuo diario", text: "4 sticker sulla copertina", cta: "Cambia gli sticker" },
  doubles: { label: "Doppie", value: "2" },
  next: { label: "Prossima bustina", value: "1 versione su 3" },
};

/** Diario 5–7b: la bustina vinta con lo studio */
export const PACK = {
  sticker: "🏛️",
  closed: { title: "Hai vinto una bustina!", text: "Dentro c’è uno sticker. Quale?", cta: "Strappala", later: "La apro dopo" },
  out: { title: "Il tempio è tuo!", text: "Dove lo attacchi?", cta: "Attaccalo nel diario →", later: "Lo attacco dopo" },
  gold: { title: "Il tempio d’oro!", text: "Edizione speciale. È raro trovarlo." },
};

export const DOUBLE = { sticker: "🐺", title: "È una doppia!", text: "Il lupo ce l’hai già.", cta: "Mettilo tra le doppie →" };

/** Diario 10: cambia gli sticker */
export const EDIT = {
  title: "I tuoi sticker",
  cancel: "Annulla",
  done: "Fatto",
  remove: "Togli questo sticker",
  add: "Tocca per aggiungere",
  color: "🎨 Colore",
  name: "✏️ Nome",
  placed: [
    { id: "w1", emoji: "🐺", name: "il lupo", x: 29, y: 18, size: 29 },
    { id: "w2", emoji: "🐺", name: "il lupo", x: 76, y: 18, size: 29 },
    { id: "s1", emoji: "⭐", name: "la stella", x: 27, y: 80, size: 29 },
  ] as PlacedSticker[],
  selected: "w2",
  tray: [
    { emoji: "🐺", name: "il lupo", count: 1 },
    { emoji: "⭐", name: "la stella", count: 1 },
    { emoji: "🦉", name: "il gufo", count: 1 },
    { emoji: "🌸", name: "il fiore", count: 1 },
    { emoji: "🏛️", name: "il tempio", count: 1 },
  ],
};

/** Diario · Home: la card «I tuoi sticker» con le bustine a step al posto delle sagome (mockup 10-Home-Bustine) */
export const HOME_PACKS = [
  { name: "Participio", emoji: "🦉", status: "Preso", fill: 1, taken: true },
  { name: "Ablativo", emoji: "🏺", status: "1 di 3", fill: 1 / 3, taken: false },
  { name: "Battaglie", emoji: "🛡️", status: "3 di 12", fill: 3 / 12, taken: false },
];
