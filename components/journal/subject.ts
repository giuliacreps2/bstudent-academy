// Colori chiari delle materie (kit Journal, regola 4): evidenziatore, segni del calendario, barre dentro un argomento.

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

/** Contorno più scuro della materia, per far vedere il colore chiaro sulla carta (≥ 3:1 sulla carta rosa e azzurra) */
export function subjectOutline(subject: string | null | undefined): string {
  switch (subject?.toLowerCase()) {
    case "latino":
      return "var(--latino-700)";
    case "greco":
      return "var(--greco-700)";
    default:
      return "var(--j-ink-muted)";
  }
}
