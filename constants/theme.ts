// Sfondi dell'app dello studente (design system «BStudent Notte»).
// Ogni sfondo è un tema CSS: si applica con data-theme sul contenitore dell'area studente
// e vale in tutta l'app dello studente, lezioni video comprese.
// Lo studente sceglie fra quelli in STUDENT_BACKGROUNDS dalla pagina «Io»; la scelta si salva
// nel backend (campo background_theme dello studente, vedi «Beta: todo»).

export const STUDENT_BACKGROUNDS = ["notte", "mare", "scogliera"] as const;
export type StudentBackground = (typeof STUDENT_BACKGROUNDS)[number];

export const DEFAULT_BACKGROUND: StudentBackground = "notte";

export const BACKGROUND_LABELS: Record<StudentBackground, string> = {
  notte: "Notte",
  mare: "Cielo sul mare",
  scogliera: "Notte sulla scogliera",
};

export function isStudentBackground(value: unknown): value is StudentBackground {
  return typeof value === "string" && (STUDENT_BACKGROUNDS as readonly string[]).includes(value);
}
