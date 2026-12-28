import Link from "next/link";
import type { ReactNode } from "react";
import { Pin } from "lucide-react";
import { JExamNote } from "@/components/journal/ExamNote";
import { MeAvatar } from "@/components/navigation/MeAvatar";
import { Button } from "@/components/journal/Button";
import { Highlight } from "@/components/journal/Highlight";
import { JSearch } from "@/components/journal/JournalSearch";
import { Note } from "@/components/journal/Note";
import { PostIt } from "@/components/journal/PostIt";
import { todayIso } from "@/lib/dates";
import { HOME_LINKS } from "@/lib/home-links";
import type { HomeReview, HomeRhythm, HomeSkill, HomeTip, HomeVideoLesson } from "@/types/home";

/* =====================================================================
   Home dello studente con il kit «Journal» (tavola 06 approvata, 16/12/2026).
   Regole in docs/kit-journal/tavole/README.md. Struttura notte, attività su carta:
   - ricerca: pillola tono su tono; 🔥 dei giorni di fila (niente XP né punti);
   - post-it giallo: l'urgenza, l'unico giallo grande della pagina;
   - sul post-it la nota della verifica; i quaderni del carosello stanno in HomeNotebooks;
   - note tono su tono (bianco all'8%, raggio 22): calendario, diario delle skill;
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
      <h2 id={id} className="text-[22px] font-extrabold leading-tight text-j-on-night">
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
export function JHeader({
  firstName,
  returning,
  rhythm,
  showAdminLink = false,
}: {
  firstName: string;
  returning: boolean;
  rhythm: HomeRhythm;
  /** «Admin» nel pannello «Io» del telefono */
  showAdminLink?: boolean;
}) {
  return (
    <header className="flex flex-wrap items-center gap-x-6 gap-y-4">
      {/* Il tondino con la foto vicino al nome porta a «Io»: sul telefono è la strada per arrivarci */}
      <div className="order-1 flex min-w-0 items-center gap-3 md:gap-4">
        <MeAvatar showAdminLink={showAdminLink} />
        <h1 className="min-w-0">
          <span className="block text-[17px] text-j-on-night-muted">{returning ? "Ciao di nuovo," : "Ciao,"}</span>
          <span className="block text-[40px] font-extrabold leading-[1.05] tracking-[-0.01em] md:text-[44px]">{firstName}</span>
        </h1>
      </div>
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
    <p className="text-[17px] leading-relaxed text-j-ink @min-[620px]:text-[18.5px]">
      Oggi traduci le{" "}
      {match ? (
        <>
          <Highlight subject={subject}>{match[1]}</Highlight>
          {match[2]}
        </>
      ) : (
        what
      )}
      .
    </p>
  );
}

/**
 * Il post-it con la nota attaccata sopra (28/12/2026). Conta la larghezza della colonna, non dello schermo:
 * da 620px la nota sta a destra dentro il post-it, che si allunga con lei; sotto spunta dal bordo in basso.
 * Passata la verifica, la nota non si vede più.
 */
export function JPostit({ review }: { review: HomeReview }) {
  const n = Number(review.todaySession.label.match(/\d+/)?.[0] ?? 1);
  const time = review.todaySession.detail.split(" · ")[1];
  return (
    <div className="@container">
      <div className="@min-[620px]:grid @min-[620px]:grid-cols-1">
        <PostIt
          labelledBy="urgenza"
          className="@min-[620px]:flex @min-[620px]:flex-col @min-[620px]:[grid-area:1/1] @min-[620px]:[&>div]:flex-1"
          label={
            <span className="flex items-center gap-2 text-[13px] tracking-[0.04em] @min-[620px]:text-[14px]">
              <Pin aria-hidden="true" size={17} className="shrink-0" />
              {review.dueLabel} · {review.kind} di {review.subject.toLowerCase()}
            </span>
          }
        >
          <div className="pb-11 @min-[620px]:flex @min-[620px]:min-h-[202px] @min-[620px]:flex-col @min-[620px]:pb-0 @min-[620px]:pr-[236px]">
            <h2 id="urgenza" className="text-[30px] font-extrabold leading-tight @min-[620px]:text-[36px]">
              {review.topic}
            </h2>
            <div className="mt-2">
              <SessionDetail detail={review.todaySession.detail} subject={review.subject} />
            </div>
            <p className="mt-3 text-[15px] font-semibold text-j-ink-muted">
              Versione · sessione {n}
              {time ? ` · ${time}` : ""}
            </p>
            <div className="mt-5 flex flex-col gap-2 @min-[620px]:mt-auto @min-[620px]:flex-row @min-[620px]:items-center @min-[620px]:gap-4 @min-[620px]:pt-5">
              <Button href={review.todaySession.href} surface="paper" className="!min-h-[52px]">
                Inizia la sessione {n} <span aria-hidden="true">→</span>
              </Button>
              <Button href={review.planHref} surface="paper" variant="tertiary" className="font-semibold">
                I prossimi giorni
              </Button>
            </div>
          </div>
        </PostIt>
        {review.dueDate >= todayIso() && (
          <JExamNote
            key={review.id}
            examId={review.id}
            title={review.kind === "interrogazione" ? "Nota per l'interrogazione" : `Nota per la ${review.kind}`}
            className="-mr-1 -mt-[52px] ml-auto w-[87%] @min-[620px]:-mr-2 @min-[620px]:mb-6 @min-[620px]:mt-[30px] @min-[620px]:w-[258px] @min-[620px]:self-start @min-[620px]:[grid-area:1/1]"
          />
        )}
      </div>
    </div>
  );
}

/* ---------- Senza una verifica in arrivo: la domanda e il consiglio di oggi ---------- */

/** È l'app a chiedere, perché da soli non se lo segnano (flussi 1, 2 e 9). TODO: «Non ora» la nasconde fino a domani */
export function JAskEvent({ first }: { first: boolean }) {
  return (
    <Note labelId="domanda-verifica" className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 id="domanda-verifica" className="text-[20px] font-extrabold leading-tight">
          {first ? "Hai una verifica di latino in arrivo?" : "Ti hanno dato una verifica di latino?"}
        </h2>
        <p className="mt-1 text-[15px] leading-snug text-j-on-night-muted">
          Vale anche per un&apos;interrogazione. Al piano ci pensiamo noi.
        </p>
      </div>
      <Button href={HOME_LINKS.addEvent} className="shrink-0">
        Sì, la segno <span aria-hidden="true">→</span>
      </Button>
    </Note>
  );
}

export function JTip({ tip }: { tip: HomeTip }) {
  return (
    <Note
      label={
        <>
          <span aria-hidden="true">💡 </span>Consiglio di oggi
        </>
      }
      labelId="consiglio"
    >
      <p className="text-[17px] leading-snug">{tip.text}</p>
      <Button href={tip.href} variant="tertiary" className="mt-2 font-semibold underline underline-offset-4">
        {tip.cta} <span aria-hidden="true">→</span>
      </Button>
    </Note>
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

/** Titolo breve: «Ablativo assoluto in 2 minuti» → «Ablativo assoluto» */
function shortTitle(title: string): string {
  return title.replace(/\s+in \d+ minut[oi]$/i, "");
}

/** Telefono: scorrono in orizzontale. Da 768px 3 per riga, 4 quando la Home è a due colonne. */
export function JLessons({ lessons, title }: { lessons: HomeVideoLesson[]; title: string }) {
  if (lessons.length === 0) return null;
  return (
    <section aria-labelledby="lezioni" className="flex flex-col gap-4">
      <JSectionTitle id="lezioni" link={{ href: "/my/study", label: "Tutte" }}>
        {title}
      </JSectionTitle>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 @min-[860px]/home:grid-cols-4">
        {lessons.map((lesson, i) => {
          const label = shortTitle(lesson.title);
          return (
            <li key={lesson.id} className="w-[256px] shrink-0 snap-start md:w-auto">
              <Link href={lesson.href} className="group flex flex-col gap-1.5 rounded-[22px]">
                <span className="relative block aspect-video w-full overflow-hidden rounded-[22px] bg-j-note-solid">
                  {/* eslint-disable-next-line @next/next/no-img-element -- fotogrammi di riferimento, poi dal catalogo */}
                  <img
                    src={lesson.thumbnailUrl ?? TEACHER_FRAMES[i % TEACHER_FRAMES.length]}
                    alt=""
                    className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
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
