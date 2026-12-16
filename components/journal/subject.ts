// Colori delle materie (kit Journal, regola 4): evidenziatore, carte degli argomenti, segni del calendario,
// barre dentro un argomento. Il colore chiaro è il fondo; l'«ink» è il contorno più scuro, ≥ 3:1 sulla carta.

export function subjectColor(subject: string | null | undefined): string {
  switch (subject?.toLowerCase()) {
    case "latino":
      return "var(--j-latin)";
    case "greco":
      return "var(--j-greek)";
    case "italiano":
      return "var(--j-italian)";
    default:
      return "var(--j-lavender)";
  }
}

export function subjectOutline(subject: string | null | undefined): string {
  switch (subject?.toLowerCase()) {
    case "latino":
      return "var(--j-latin-ink)";
    case "greco":
      return "var(--j-greek-ink)";
    case "italiano":
      return "var(--j-italian-ink)";
    default:
      return "var(--j-ink-muted)";
  }
}

/** Evidenziatore: colore della materia, giallo per le materie senza colore (o per chi lo sceglie) */
export function highlightColor(subject: string | null | undefined): string {
  switch (subject?.toLowerCase()) {
    case "latino":
    case "greco":
    case "italiano":
      return subjectColor(subject);
    default:
      return "var(--j-highlight)";
  }
}
