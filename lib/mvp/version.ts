// Dati di esempio della pagina «Versione» (/my/version): stanno tutti qui finché non arriva il backend.

export type VersionSummary = {
  id: string;
  title: string;
  author: string;
  /** 1 facile … 3 difficile */
  difficulty: 1 | 2 | 3;
  lines: number;
};

/** La consigliata: la copertina è il disegno CampScene */
export type RecommendedVersion = VersionSummary & { work: string; hook: string };

export type AlternativeVersion = VersionSummary & { cover: string };

/** Una versione nella lista da guardare: copertina, oppure iniziale greca dell'autore. Senza nessuna delle due: CampScene */
export type PreviewVersion = VersionSummary & { cover?: string; initial?: string };

export const RECOMMENDED_VERSION: RecommendedVersion = {
  id: "cesare-contro-gli-elvezi",
  title: "Cesare contro gli Elvezi",
  author: "Cesare",
  work: "La guerra gallica",
  hook: "I soldati di Cesare scendono dalla collina: davanti hanno un popolo intero.",
  difficulty: 2,
  lines: 6,
};

export const ALTERNATIVE_VERSIONS: AlternativeVersion[] = [
  { id: "romolo-e-remo", title: "Romolo e Remo", author: "Eutropio", difficulty: 1, lines: 12, cover: "/romolo-e-remo.svg" },
  { id: "dedalo-e-icaro", title: "Dedalo e Icaro", author: "Igino", difficulty: 2, lines: 6, cover: "/dedalo-e-icaro.svg" },
  {
    id: "giuramento-di-annibale",
    title: "Il giuramento di Annibale",
    author: "Cornelio Nepote",
    difficulty: 3,
    lines: 6,
    cover: "/giuramento-di-annibale.svg",
  },
];

/** Esempi da guardare nella scelta della materia: le versioni di greco non ci sono ancora */
const GREEK_VERSIONS: PreviewVersion[] = [
  { id: "volpe-e-uva", title: "La volpe e l'uva", author: "Esopo", difficulty: 1, lines: 6, initial: "Α" },
  { id: "il-mare", title: "Il mare! Il mare!", author: "Senofonte", difficulty: 2, lines: 6, initial: "Ξ" },
  { id: "lupo-e-agnello", title: "Il lupo e l'agnello", author: "Esopo", difficulty: 1, lines: 6, initial: "Α" },
  { id: "per-l-invalido", title: "Per l'invalido", author: "Lisia", difficulty: 3, lines: 6, initial: "Λ" },
];

/** Le materie. locked: si vede ma non si sceglie. TODO (backend, subito dopo l'MVP): docs/backend-versione.md */
export const VERSION_SUBJECTS: { id: "latino" | "greco"; title: string; authors: string; versions: PreviewVersion[]; locked: boolean }[] = [
  {
    id: "latino",
    title: "Latino",
    authors: "Cesare, Nepote, Eutropio, Igino",
    versions: [RECOMMENDED_VERSION, ...ALTERNATIVE_VERSIONS],
    locked: false,
  },
  { id: "greco", title: "Greco", authors: "Esopo, Senofonte, Lisia", versions: GREEK_VERSIONS, locked: true },
];

/** Gli autori delle versioni, in ordine alfabetico. TODO (backend): docs/backend-versione.md */
export const VERSION_AUTHORS: string[] = [...new Set([RECOMMENDED_VERSION, ...ALTERNATIVE_VERSIONS].map((v) => v.author))].sort((a, b) =>
  a.localeCompare(b, "it"),
);

export function searchAuthors(query: string): string[] {
  const q = query.trim().toLowerCase();
  return VERSION_AUTHORS.filter((a) => a.toLowerCase().includes(q));
}

export function findVersion(id: string): VersionSummary | undefined {
  return [RECOMMENDED_VERSION, ...ALTERNATIVE_VERSIONS].find((v) => v.id === id);
}
