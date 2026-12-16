import Link from "next/link";
import type { ReactNode } from "react";
import { JSearch } from "@/components/journal/JournalSearch";
import { subjectColor, subjectOutline } from "@/components/journal/subject";
import type { HomeDailyExercise, HomeReview, HomeRhythm, HomeSkill, HomeStudyResume, HomeVideoLesson } from "@/types/home";

/* =====================================================================
   Home dello studente con il kit «Journal» (tavola 06 approvata, 16/12/2026).
   Regole in docs/kit-journal/tavole/README.md. Struttura notte, attività su carta:
   - ricerca: pillola tono su tono; 🔥 dei giorni di fila (niente XP né punti);
   - post-it giallo: l'urgenza, l'unico giallo grande della pagina;
   - Studia (rosa, righe) e Palestra (azzurra, quadretti): card squircle 44;
   - note tono su tono (bianco all'8%, raggio 22): calendario, nota, diario delle skill;
   - lezioni: card video 16:9 con la professoressa.
   ===================================================================== */

/** Fotogrammi della professoressa finché il backend non manda i suoi (immagini di riferimento di Giulia) */
const TEACHER_FRAMES = ["/journal/t1.jpg", "/journal/t2.jpg", "/journal/t3.jpg"];

/** Adesivi della mini-copertina del diario: solo decorazione */
const DIARY_STICKERS = ["🦉", "⭐", "🎧"];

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

/* ---------- Saluto, ricerca e giorni di fila ---------- */

/**
 * Telefono e tablet verticale: saluto e 🔥 sulla prima riga, la ricerca va a capo a tutta larghezza.
 * Da 1024px la ricerca sta nella riga del saluto, fra il nome e la 🔥 (a 768 non ci sta, come nella tavola 06).
 */
export function JHeader({ firstName, returning, rhythm }: { firstName: string; returning: boolean; rhythm: HomeRhythm }) {
  return (
    <header className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <h1 className="order-1 min-w-0">
        <span className="block text-[17px] text-j-on-night-muted">{returning ? "Ciao di nuovo," : "Benvenuta,"}</span>
        <span className="block text-[40px] font-extrabold leading-[1.05] tracking-[-0.01em] md:text-[44px]">{firstName}</span>
      </h1>
      <JSearch className="order-3 w-full lg:order-2 lg:w-auto lg:flex-1" />
      {returning && (
        <p className="order-2 ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-j-pill bg-j-note px-4 text-[15px] font-bold lg:order-3 lg:ml-0">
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

/* ---------- Post-it dell'urgenza ---------- */

/** «righe 7–12 della versione di Cesare · circa 1 ora» → evidenzia «righe 7–12» col colore della materia */
function SessionDetail({ detail, subject }: { detail: string; subject: string }) {
  const [what] = detail.split(" · ");
  const match = what.match(/^(righe\s+[\d–-]+)(.*)$/);
  return (
    <p className="text-[17px] leading-relaxed text-j-ink">
      Oggi traduci le{" "}
      {match ? (
        <>
          <mark className="rounded-[4px] px-1 text-j-ink" style={{ background: subjectColor(subject) }}>
            {match[1]}
          </mark>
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

/**
 * Tutta la card si tocca: il link principale copre la card (after:inset-0).
 * Un link secondario (es. «📝 Ultimo appunto») sta sopra, con z-10: niente link dentro un link.
 * Sul telefono le due card stanno affiancate e la descrizione si nasconde, come nella tavola 06.
 */
function NotebookCard({
  kind,
  href,
  title,
  children,
  extra,
  progress,
}: {
  kind: "studia" | "palestra";
  href: string;
  title: string;
  children: ReactNode;
  extra?: ReactNode;
  progress?: { done: number; total: number; subject: string };
}) {
  const studia = kind === "studia";
  const label = studia ? "Studia" : "Palestra";
  const pct = progress ? Math.round((progress.done / progress.total) * 100) : 0;
  return (
    <article className="j-card group relative pt-4 transition-transform hover:-translate-y-0.5">
      {/* Etichetta del quaderno */}
      <span
        aria-hidden="true"
        className={`absolute left-6 top-0 z-10 rounded-t-[10px] px-3 pb-1 pt-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink sm:left-8 ${
          studia ? "bg-j-italian" : "bg-j-latin"
        }`}
      >
        {label}
      </span>
      <div
        className={`j-squircle j-card-surface j-on-paper flex h-full min-h-[200px] flex-col py-5 pl-8 pr-3 text-j-ink shadow-[0_12px_28px_rgba(0,0,0,0.3)] sm:min-h-[220px] sm:py-6 sm:pl-10 sm:pr-5 ${
          studia ? "j-lines bg-j-studia" : "j-grid bg-j-palestra"
        }`}
      >
        {/* Cerchio-bottone notte */}
        <span
          aria-hidden="true"
          className="absolute right-3 top-8 flex size-11 items-center justify-center rounded-full bg-j-night text-[20px] text-j-on-night group-hover:bg-[#2a2140] sm:right-5 sm:top-9 sm:size-12"
        >
          →
        </span>
        <h3 className="pr-12 text-[17px] font-extrabold leading-[1.2] sm:pr-14 sm:text-[22px] sm:leading-[1.15] lg:text-[19px] xl:text-[22px]">
          <Link href={href} className="j-card-main after:absolute after:inset-0 after:rounded-[var(--j-radius-card)] after:content-['']">
            <span aria-hidden="true">{studia ? "📚 " : "🏋️ "}</span>
            <span className="sr-only">{label}: </span>
            {title}
          </Link>
        </h3>
        <p className="mt-2 hidden pr-12 text-[15px] leading-snug text-j-ink-muted sm:block">{children}</p>
        {extra && <div className="relative z-10 mt-2 self-start">{extra}</div>}
        {progress && (
          <div className="mt-auto flex items-center gap-3 pt-4 text-[14px] font-bold">
            <span
              role="progressbar"
              aria-label={`Pezzi fatti: ${progress.done} di ${progress.total}`}
              aria-valuemin={0}
              aria-valuemax={progress.total}
              aria-valuenow={progress.done}
              className="block h-2.5 flex-1 overflow-hidden rounded-full border bg-[rgba(255,255,255,0.55)]"
              style={{ borderColor: subjectOutline(progress.subject) }}
            >
              <span
                className="block h-full rounded-full"
                style={{ width: `${pct}%`, background: subjectColor(progress.subject), boxShadow: `inset -1px 0 0 ${subjectOutline(progress.subject)}` }}
              />
            </span>
            <span aria-hidden="true">
              {progress.done}/{progress.total}
            </span>
          </div>
        )}
      </div>
    </article>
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
    <NotebookCard
      kind="studia"
      href={resume.href}
      title={resume.topic}
      progress={{ done: resume.pieceIndex - 1, total: 4, subject: resume.subject }}
      extra={
        <Link
          href="/my/notebook"
          className="inline-flex min-h-11 items-center text-[14px] font-bold text-j-ink underline underline-offset-4"
        >
          <span aria-hidden="true">📝&nbsp;</span>Ultimo appunto
        </Link>
      }
    >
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

/* ---------- Nota personale (il promemoria) ---------- */

export function JNote({ note }: { note: string | null }) {
  return (
    <section aria-label="La tua nota" className="flex items-start justify-between gap-4 rounded-j-note bg-j-note px-6 py-5">
      <div className="min-w-0">
        <Eyebrow className="text-j-on-night-muted">La tua nota</Eyebrow>
        <p className="mt-2 text-[17px] leading-snug text-j-on-night">{note ?? "Scrivi qui quello che non vuoi dimenticare."}</p>
      </div>
      <Link
        href="/my/notebook"
        className="-mt-2 inline-flex min-h-11 shrink-0 items-center text-[15px] font-semibold text-j-tertiary underline underline-offset-4 hover:text-j-on-night"
      >
        {note ? "Modifica" : "Scrivi"}
        <span className="sr-only"> la nota</span>
      </Link>
    </section>
  );
}

/* ---------- Il tuo diario (skill) ---------- */

function DiaryCover({ firstName }: { firstName: string }) {
  return (
    <div aria-hidden="true" className="relative h-[132px] w-[100px] shrink-0 -rotate-2">
      {/* dorso */}
      <span className="absolute inset-y-1 left-0 w-3 rounded-l-[8px] bg-[#c4b2e4]" />
      <span className="absolute inset-0 left-1.5 rounded-[6px_12px_12px_6px] bg-j-lavender shadow-[0_8px_18px_rgba(0,0,0,0.35)]" />
      <span className="j-washi absolute -left-1 -top-1.5 h-4 w-12 -rotate-6 rounded-[2px]" />
      <span className="absolute inset-x-4 top-[46px] rounded-[6px] bg-j-photocopy px-1 py-1.5 text-center text-j-ink">
        <span className="block text-[7px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">Diario di</span>
        <span className="block truncate text-[12px] font-extrabold leading-tight">{firstName}</span>
      </span>
      <span className="j-sticker absolute left-4 top-3 text-[20px] -rotate-6">{DIARY_STICKERS[0]}</span>
      <span className="j-sticker absolute bottom-2.5 left-4 text-[18px] rotate-6">{DIARY_STICKERS[1]}</span>
      <span className="j-sticker absolute bottom-2 right-2 text-[18px] -rotate-3">{DIARY_STICKERS[2]}</span>
    </div>
  );
}

function SkillRow({ skill }: { skill: HomeSkill }) {
  const total = skill.pointsInLevel + skill.pointsToNext;
  const pct = total > 0 ? Math.round((skill.pointsInLevel / total) * 100) : 0;
  return (
    <li className="grid grid-cols-[24px_minmax(0,1fr)] items-center gap-x-2.5">
      <span aria-hidden="true" className="row-span-2 text-[18px] leading-none">
        {skill.emoji}
      </span>
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-[15px] font-bold">{skill.name}</span>
        <span className="text-[13px] text-j-on-night-muted">Liv. {skill.level}</span>
      </span>
      <span
        role="progressbar"
        aria-label={`${skill.name}, livello ${skill.level}`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={skill.pointsInLevel}
        aria-valuetext={`${skill.pointsToNext} punti al livello ${skill.level + 1}`}
        className="mt-1 block h-1 overflow-hidden rounded-full bg-white/10"
      >
        <span className="block h-full rounded-full bg-j-warm-white" style={{ width: `${pct}%` }} />
      </span>
    </li>
  );
}

/** `id` diverso per ogni copia: la card compare in due punti della pagina, una sola visibile per volta */
export function JDiary({ id, firstName, skills }: { id: string; firstName: string; skills: HomeSkill[] }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 rounded-j-note bg-j-note px-5 pb-3 pt-5">
      <Eyebrow className="text-j-on-night-muted">
        <span id={id}>Il tuo diario</span>
      </Eyebrow>
      <div className="flex items-center gap-5">
        <DiaryCover firstName={firstName} />
        <ul className="flex min-w-0 flex-1 flex-col gap-3">
          {skills.map((skill) => (
            <SkillRow key={skill.name} skill={skill} />
          ))}
        </ul>
      </div>
      <Link
        href="/my/progress"
        className="inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-j-tertiary underline underline-offset-4 hover:text-j-on-night"
      >
        Apri il diario <span aria-hidden="true">&nbsp;→</span>
      </Link>
    </section>
  );
}

/* ---------- Lezioni ---------- */

/** Titolo breve per l'etichetta: «Ablativo assoluto in 2 minuti» → «Ablativo assoluto» */
function shortTitle(title: string): string {
  return title.replace(/\s+in \d+ minut[oi]$/i, "");
}

/** Telefono: scorrono in orizzontale. Da 768px 3 per riga, da 1024px 4. */
export function JLessons({ lessons, title }: { lessons: HomeVideoLesson[]; title: string }) {
  if (lessons.length === 0) return null;
  return (
    <section aria-labelledby="lezioni" className="flex flex-col gap-4">
      <JSectionTitle id="lezioni" link={{ href: "/my/study", label: "Tutte" }}>
        {title}
      </JSectionTitle>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-4">
        {lessons.map((lesson, i) => {
          const label = shortTitle(lesson.title);
          return (
            <li key={lesson.id} className="w-[272px] shrink-0 snap-start md:w-auto">
              <Link href={lesson.href} className="group flex flex-col gap-3 rounded-[22px]">
                <span className="relative block aspect-video w-full overflow-hidden rounded-[22px] bg-j-note-solid">
                  {/* eslint-disable-next-line @next/next/no-img-element -- fotogrammi di riferimento, poi dal catalogo */}
                  <img
                    src={lesson.thumbnailUrl ?? TEACHER_FRAMES[i % TEACHER_FRAMES.length]}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-64px)] truncate rounded-[10px] bg-j-photocopy px-2.5 py-1 text-[13px] md:text-[12px] xl:text-[13px] font-bold text-j-ink"
                  >
                    {label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 flex size-11 items-center justify-center rounded-full bg-j-photocopy text-j-ink shadow-[0_4px_12px_rgba(0,0,0,0.25)]"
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
