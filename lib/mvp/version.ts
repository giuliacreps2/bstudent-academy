// Dati di esempio della pagina «Versione» (/my/version): stanno tutti qui finché non arriva il backend.

import type { SubjectId } from "@/components/journal/SubjectSwitch";

export type VersionSummary = {
  id: string;
  title: string;
  author: string;
  /** 1 facile … 3 difficile */
  difficulty: 1 | 2 | 3;
  lines: number;
};

/** La consigliata. Senza copertina: il disegno CampScene */
export type RecommendedVersion = VersionSummary & { work: string; hook: string; cover?: string };

export type AlternativeVersion = VersionSummary & { cover: string };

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

/** Esempi per vedere la pagina con Greco: le versioni vere non ci sono ancora. TODO (Giulia): testi e disegni di prova */
const GREEK_RECOMMENDED: RecommendedVersion = {
  id: "il-mare",
  title: "Il mare! Il mare!",
  author: "Senofonte",
  work: "Anabasi",
  hook: "I soldati arrivano in cima al monte e gridano: davanti a loro c'è il mare.",
  difficulty: 2,
  lines: 6,
  cover: "/il-mare.svg",
};

const GREEK_ALTERNATIVES: AlternativeVersion[] = [
  { id: "volpe-e-uva", title: "La volpe e l'uva", author: "Esopo", difficulty: 1, lines: 6, cover: "/la-volpe-e-l-uva.svg" },
  { id: "lupo-e-agnello", title: "Il lupo e l'agnello", author: "Esopo", difficulty: 1, lines: 6, cover: "/il-lupo-e-l-agnello.svg" },
  { id: "per-l-invalido", title: "Per l'invalido", author: "Lisia", difficulty: 3, lines: 6, cover: "/per-l-invalido.svg" },
];

export type VersionSubject = {
  id: SubjectId;
  title: string;
  recommended: RecommendedVersion;
  alternatives: AlternativeVersion[];
  /** Si guarda ma non si apre */
  locked: boolean;
};

/** Le materie. TODO (backend, subito dopo l'MVP): docs/backend-versione.md */
export const VERSION_SUBJECTS: VersionSubject[] = [
  {
    id: "latino",
    title: "Latino",
    recommended: RECOMMENDED_VERSION,
    alternatives: ALTERNATIVE_VERSIONS,
    locked: false,
  },
  {
    id: "greco",
    title: "Greco",
    recommended: GREEK_RECOMMENDED,
    alternatives: GREEK_ALTERNATIVES,
    locked: true,
  },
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
