// Etichetta materia: azzurro = Latino, menta = Greco. Solo in piccolo, il nome è sempre scritto.
export function SubjectTag({ subject }: { subject: string }) {
  const greek = subject.toLowerCase().startsWith("grec");
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
        greek ? "bg-subject-greek-bg text-subject-greek" : "bg-subject-latin-bg text-subject-latin"
      }`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {subject}
    </span>
  );
}
