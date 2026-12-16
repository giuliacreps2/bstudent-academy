import Link from "next/link";
import type { ReactNode } from "react";
import { dayOfMonth } from "@/lib/dates";
import type { HomeDailyExercise, HomeReview, HomeRhythm, HomeStudyResume, HomeVideoLesson, WeekDay } from "@/types/home";

/* =====================================================================
   Home dello studente con il kit «Journal» (prova 2 approvata, 16/12/2026).
   Regole in docs/kit-journal/tavole/README.md. Struttura notte, attività su carta:
   - post-it giallo: l'urgenza, l'unico giallo della pagina;
   - Studia (rosa, righe) e Palestra (azzurra, quadretti): card squircle 44;
   - note tono su tono (bianco all'8%, raggio 22) per calendario e nota personale;
   - lezioni: card video 16:9 con la professoressa.
   ===================================================================== */

/** Fotogrammi della professoressa finché il backend non manda i suoi (immagini di riferimento di Giulia) */
const TEACHER_FRAMES = ["/journal/t1.jpg", "/journal/t2.jpg", "/journal/t3.jpg"];

// TODO: la nota personale dal backend (oggi non c'è un campo): testo della prova approvata
const MOCK_NOTE = "Chiedere alla prof se nella verifica c'è anche il gerundivo.";

/* ---------- Pezzi comuni ---------- */

export function JSectionTitle({ id, children, link }: { id: string; children: ReactNode; link?: { href: string; label: string } }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 id={id} className="text-[20px] font-extrabold leading-tight text-j-on-night md:text-[22px]">
        {children}
      </h2>
      {link && (
        <Link
          href={link.href}
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-j-tertiary underline underline-offset-4 hover:text-j-on-night"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}

/** Etichetta piccola in maiuscolo (11/800) */
function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[11px] font-extrabold uppercase tracking-[0.12em] ${className}`}>{children}</p>;
}

/* ---------- Saluto e settimana ---------- */

export function JHeader({ firstName, returning, rhythm }: { firstName: string; returning: boolean; rhythm: HomeRhythm }) {
  return (
    <header className="flex items-start justify-between gap-4">
      <h1>
        <span className="block text-[17px] text-j-on-night-muted">{returning ? "Ciao di nuovo," : "Benvenuta,"}</span>
        <span className="block text-[40px] font-extrabold leading-[1.05] tracking-[-0.01em] md:text-[48px]">{firstName}</span>
      </h1>
      {returning && (
        <p className="mt-1 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-j-pill bg-j-note px-4 text-[15px] font-bold">
          <span aria-hidden="true">🔥</span>
          <span>
            {rhythm.done} {rhythm.done === 1 ? "giorno" : "giorni"}
            <span className="sr-only"> di studio questa settimana</span>
          </span>
        </p>
      )}
    </header>
  );
}

/** Settimana: ogni giorno è una nota; oggi è chiaro */
export function JWeek({ days }: { days: WeekDay[] }) {
  return (
    <nav aria-label="La tua settimana">
      <ol className="grid grid-cols-7 gap-1.5 md:gap-2">
        {days.map((day) => (
          <li key={day.date}>
            <Link
              href={`/my/calendar?giorno=${day.date}`}
              aria-current={day.isToday ? "date" : undefined}
              aria-label={`${day.name} ${dayOfMonth(day.date)}${day.isToday ? ", oggi" : ""}${day.task ? `, ${day.task.label}: ${day.task.detail}` : ""}`}
              className={`flex min-h-[60px] flex-col items-center justify-center rounded-[16px] py-2 md:min-h-[68px] ${
                day.isToday ? "bg-j-photocopy text-j-ink" : "bg-j-note text-j-on-night hover:bg-j-note-solid"
              }`}
            >
              <span className={`text-[11px] font-semibold uppercase ${day.isToday ? "text-j-ink" : "text-j-on-night-muted"}`}>{day.short}</span>
              <span className="text-[19px] font-extrabold leading-tight">{dayOfMonth(day.date)}</span>
              {day.task && !day.isToday && <span aria-hidden="true" className="mt-0.5 size-1.5 rounded-full bg-j-tertiary" />}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- Post-it dell'urgenza ---------- */

/** «righe 7–12 della versione di Cesare · circa 1 ora» → evidenzia «righe 7–12» col colore della materia */
function SessionDetail({ detail, subject }: { detail: string; subject: string }) {
  const [what] = detail.split(" · ");
  const match = what.match(/^(righe\s+[\d–-]+)(.*)$/);
  const highlight = subject.toLowerCase() === "greco" ? "bg-j-greek" : subject.toLowerCase() === "italiano" ? "bg-j-italian" : "bg-j-latin";
  return (
    <p className="text-[17px] leading-relaxed text-j-ink">
      Oggi traduci le{" "}
      {match ? (
        <>
          <mark className={`rounded-[4px] px-1 text-j-ink ${highlight}`}>{match[1]}</mark>
          {match[2]}
        </>
      ) : (
        what
      )}
      .
    </p>
  );
}

export function JPostit({ review }: { review: HomeReview }) {
  const n = Number(review.todaySession.label.match(/\d+/)?.[0] ?? 1);
  const time = review.todaySession.detail.split(" · ")[1];
  return (
    <section aria-labelledby="urgenza" className="relative pt-3">
      <span aria-hidden="true" className="j-washi absolute left-1/2 top-0 z-10 h-7 w-28 -translate-x-1/2 -rotate-2 rounded-[2px]" />
      <div className="j-on-paper -rotate-[1.2deg] rounded-[6px_6px_22px_6px] bg-j-postit px-6 pb-6 pt-7 text-j-ink shadow-[0_14px_30px_rgba(0,0,0,0.35)] md:px-8">
        <Eyebrow className="text-j-ink">
          <span aria-hidden="true">📌 </span>
          {review.dueLabel} · {review.kind}
        </Eyebrow>
        <h2 id="urgenza" className="mt-2 text-[28px] font-extrabold leading-tight md:text-[32px]">
          {review.topic}
        </h2>
        <div className="mt-2">
          <SessionDetail detail={review.todaySession.detail} subject={review.subject} />
        </div>
        <p className="mt-3 text-[15px] font-semibold text-j-ink-muted">
          {review.subject} · sessione {n}
          {time ? ` · ${time}` : ""}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
          <Link
            href={review.todaySession.href}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-j-pill bg-j-night px-7 text-[17px] font-bold text-j-on-night hover:bg-[#2a2140] sm:min-w-64"
          >
            Inizia la sessione {n} <span aria-hidden="true">→</span>
          </Link>
          <Link
            href={review.planHref}
            className="inline-flex min-h-11 items-center justify-center font-semibold text-j-ink underline underline-offset-4"
          >
            I prossimi giorni
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Studia e Palestra: card di quaderno ---------- */

function NotebookCard({
  kind,
  href,
  title,
  children,
  progress,
}: {
  kind: "studia" | "palestra";
  href: string;
  title: string;
  children: ReactNode;
  progress?: { done: number; total: number };
}) {
  const studia = kind === "studia";
  const label = studia ? "Studia" : "Palestra";
  const pct = progress ? Math.round((progress.done / progress.total) * 100) : 0;
  return (
    <Link
      href={href}
      aria-label={`${label}: ${title}`}
      className="group relative block pt-4 transition-transform hover:-translate-y-0.5"
    >
      {/* Etichetta del quaderno */}
      <span
        aria-hidden="true"
        className={`absolute left-8 top-0 z-10 rounded-t-[10px] px-3 pb-1 pt-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink ${
          studia ? "bg-j-italian" : "bg-j-latin"
        }`}
      >
        {label}
      </span>
      <span
        className={`j-squircle j-on-paper flex min-h-[220px] flex-col py-6 pl-10 pr-5 text-j-ink shadow-[0_12px_28px_rgba(0,0,0,0.3)] ${
          studia ? "j-lines bg-j-studia" : "j-grid bg-j-palestra"
        }`}
      >
        {/* Cerchio-bottone notte */}
        <span
          aria-hidden="true"
          className="absolute right-5 top-9 flex size-12 items-center justify-center rounded-full bg-j-night text-[20px] text-j-on-night group-hover:bg-[#2a2140]"
        >
          →
        </span>
        <span className="pr-14 text-[22px] font-extrabold leading-[1.15]">
          <span aria-hidden="true">{studia ? "📚 " : "🏋️ "}</span>
          {title}
        </span>
        <span className="mt-2 pr-12 text-[15px] leading-snug text-j-ink-muted">{children}</span>
        {progress && (
          <span className="mt-auto flex items-center gap-3 pt-5 text-[14px] font-bold">
            <span
              role="progressbar"
              aria-label={`Pezzi fatti: ${progress.done} di ${progress.total}`}
              aria-valuemin={0}
              aria-valuemax={progress.total}
              aria-valuenow={progress.done}
              className="block h-2 flex-1 overflow-hidden rounded-full bg-[rgba(42,33,64,0.14)]"
            >
              <span className="block h-full rounded-full bg-j-night" style={{ width: `${pct}%` }} />
            </span>
            <span aria-hidden="true">
              {progress.done}/{progress.total}
            </span>
          </span>
        )}
      </span>
    </Link>
  );
}

export function JStudyCard({ resume }: { resume: HomeStudyResume | null }) {
  if (!resume) {
    return (
      <NotebookCard kind="studia" href="/my/study" title="Scegli un argomento">
        L&apos;ultimo argomento fatto in classe, in 4 pezzi.
      </NotebookCard>
    );
  }
  return (
    <NotebookCard kind="studia" href={resume.href} title={resume.topic} progress={{ done: resume.pieceIndex - 1, total: 4 }}>
      Riprendi dal pezzo {resume.pieceIndex}: {resume.pieceTitle.charAt(0).toLowerCase() + resume.pieceTitle.slice(1)}
    </NotebookCard>
  );
}

export function JGymCard({ exercise }: { exercise: HomeDailyExercise | null }) {
  if (!exercise) {
    return (
      <NotebookCard kind="palestra" href="/my/exercises" title="Il primo esercizio">
        Uno al giorno basta per tenere il ritmo.
      </NotebookCard>
    );
  }
  // TODO: titolo dal backend: «Occhio al …» va bene solo per argomenti come «participio»
  return (
    <NotebookCard kind="palestra" href={exercise.href} title={`Occhio al ${exercise.topic}`}>
      Qui in tanti inciampano: uno al giorno basta.
    </NotebookCard>
  );
}

/* ---------- Nota personale ---------- */

export function JNote() {
  return (
    <section aria-labelledby="nota" className="flex items-start justify-between gap-4 rounded-j-note bg-j-note px-6 py-5">
      <div className="min-w-0">
        <Eyebrow className="text-j-on-night-muted">
          <span id="nota">La tua nota</span>
        </Eyebrow>
        <p className="mt-2 text-[17px] leading-snug text-j-on-night">{MOCK_NOTE}</p>
      </div>
      <Link
        href="/my/notebook"
        className="inline-flex min-h-11 shrink-0 items-center text-[15px] font-semibold text-j-tertiary underline underline-offset-4 hover:text-j-on-night"
      >
        Modifica<span className="sr-only"> la nota</span>
      </Link>
    </section>
  );
}

/* ---------- Lezioni ---------- */

function lessonKind(href: string): "studia" | "palestra" {
  return href.startsWith("/my/exercises") ? "palestra" : "studia";
}

/** Titolo breve per l'etichetta: «Ablativo assoluto in 2 minuti» → «Ablativo assoluto» */
function shortTitle(title: string): string {
  return title.replace(/\s+in \d+ minut[oi]$/i, "");
}

export function JLessons({ lessons, title }: { lessons: HomeVideoLesson[]; title: string }) {
  if (lessons.length === 0) return null;
  return (
    <section aria-labelledby="lezioni" className="flex flex-col gap-4">
      <JSectionTitle id="lezioni" link={{ href: "/my/study", label: "Tutte" }}>
        {title}
      </JSectionTitle>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 xl:grid-cols-4">
        {lessons.map((lesson, i) => {
          const kind = lessonKind(lesson.href);
          const label = shortTitle(lesson.title);
          return (
            <li key={lesson.id} className="w-[272px] shrink-0 snap-start md:w-auto">
              <Link href={lesson.href} className="group flex flex-col gap-3">
                <span className="relative block aspect-video w-full overflow-hidden rounded-[22px] bg-j-note-solid">
                  {/* eslint-disable-next-line @next/next/no-img-element -- fotogrammi di riferimento, poi dal catalogo */}
                  <img
                    src={lesson.thumbnailUrl ?? TEACHER_FRAMES[i % TEACHER_FRAMES.length]}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-j-pill px-2.5 py-1 text-[13px] font-bold text-j-ink ${
                      kind === "studia" ? "bg-j-studia" : "bg-j-palestra"
                    }`}
                  >
                    <span aria-hidden="true">{kind === "studia" ? "📚 " : "🏋️ "}</span>
                    {kind === "studia" ? "Studia" : "Palestra"}
                  </span>
                  <span aria-hidden="true" className="absolute bottom-3 left-3 max-w-[70%] truncate rounded-[10px] bg-j-photocopy px-3 py-1.5 text-[14px] font-bold text-j-ink">
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 flex size-11 items-center justify-center rounded-full bg-j-photocopy text-j-ink shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
                  >
                    <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                    </svg>
                  </span>
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[17px] font-bold leading-snug text-j-on-night group-hover:underline">{label}</span>
                  <span className="text-[14px] text-j-on-night-muted">
                    {lesson.subject ? `${lesson.subject} · ${lesson.durationLabel}` : lesson.durationLabel}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
