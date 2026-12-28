import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Lock } from "lucide-react";
import { MeAvatar } from "@/components/navigation/MeAvatar";
import { Button } from "@/components/journal/Button";
import { NotificationBell } from "@/components/home/NotificationBell";
import { PackButton } from "@/components/home/PackButton";
import { JSearch } from "@/components/journal/JournalSearch";
import { Note } from "@/components/journal/Note";
import { HOME_LINKS } from "@/lib/home-links";
import { STUDY_HREF } from "@/lib/study";
import type { HomePacks } from "@/lib/mvp/home";
import type { HomeNotices, HomeSkill, HomeTip, HomeVideoLesson } from "@/types/home";

/* =====================================================================
   Home dello studente con il kit «Journal» (tavola 06 approvata, 16/12/2026).
   Regole in docs/kit-journal/tavole/README.md. Struttura notte, attività su carta:
   - ricerca: pillola tono su tono; accanto al nome la bustina (components/home/PackButton);
   - in alto la cosa di oggi (components/home/HomeTop); i quaderni del carosello stanno in HomeNotebooks;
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

/* ---------- Saluto, ricerca, bustina e notifiche ---------- */

/**
 * Telefono e tablet verticale: saluto, campanella e bustina sulla prima riga, la ricerca va a capo a tutta larghezza.
 * Da 1024px la ricerca sta nella riga del saluto, fra il nome e la bustina (a 768 non ci sta, come nella tavola 06).
 */
export function JHeader({
  firstName,
  returning,
  packs,
  trialActive,
  notices,
  closeValue,
  showAdminLink = false,
}: {
  firstName: string;
  returning: boolean;
  packs: HomePacks;
  trialActive: boolean;
  notices: HomeNotices;
  closeValue: string | null;
  /** «Admin» nel pannello «Io» del telefono */
  showAdminLink?: boolean;
}) {
  // Sul telefono tutto sta su una riga: il nome si stringe quanto serve. 232px = margini, tondino, spazi, bustina e campanella;
  // una lettera è larga circa mezzo carattere
  const letters = Math.max(1, ...firstName.split(/\s+/).map((w) => w.length));
  const nameSize = `clamp(16px, calc((100vw - 232px) / ${(letters * 0.55).toFixed(2)}), 32px)`;

  return (
    <header className="flex flex-wrap items-center gap-x-3 gap-y-4 md:gap-x-6">
      {/* Il tondino con la foto vicino al nome porta a «Io»: sul telefono è la strada per arrivarci */}
      <div className="order-1 flex min-w-0 flex-1 items-center gap-3 md:flex-none md:gap-4">
        <MeAvatar showAdminLink={showAdminLink} />
        <h1 className="min-w-0">
          <span className="block whitespace-nowrap text-[15px] text-j-on-night-muted md:text-[17px]">{returning ? "Ciao di nuovo," : "Ciao,"}</span>
          <span
            style={{ "--name-size": nameSize } as CSSProperties}
            className="block text-[length:var(--name-size)] font-extrabold leading-[1.05] tracking-[-0.01em] md:text-[44px]"
          >
            {firstName}
          </span>
        </h1>
      </div>
      <JSearch className="order-3 w-full lg:order-2 lg:w-auto lg:flex-1" />
      {/* La bustina al bordo: il pollice arriva prima a lei. relative: il menu della campanella si aggancia qui */}
      <div className="relative order-2 ml-auto flex shrink-0 items-center gap-2 md:gap-3 lg:order-3 lg:ml-0">
        <NotificationBell notices={notices} closeValue={closeValue} />
        <PackButton packs={packs} trialActive={trialActive} />
      </div>
    </header>
  );
}

/* ---------- Il consiglio di oggi ---------- */

/** canChoose: false se Impara è chiusa (prova non attivata) */
export function JTip({ tip, canChoose }: { tip: HomeTip; canChoose: boolean }) {
  return (
    <Note
      label={
        <>
          <span aria-hidden="true">💡 </span>Consiglio di oggi
        </>
      }
      labelId="consiglio"
    >
      <p className="text-[17px] font-bold leading-snug">{tip.text}</p>
      {tip.reason && <p className="mt-0.5 text-[15px] text-j-on-night-muted">{tip.reason}</p>}
      <div className="mt-2 flex flex-wrap items-center gap-x-4">
        <Button href={tip.href} variant="tertiary" className="-ml-2 font-semibold underline underline-offset-4">
          {tip.cta} <span aria-hidden="true">→</span>
        </Button>
        {/* Può sempre fare altro */}
        {canChoose && (
          <Button href={HOME_LINKS.search} variant="tertiary" className="font-semibold">
            Scelgo altro
          </Button>
        )}
      </div>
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
export function JLessons({ lessons, title, locked }: { lessons: HomeVideoLesson[]; title: string; locked: boolean }) {
  if (lessons.length === 0) return null;
  return (
    <section aria-labelledby="lezioni" className="flex flex-col gap-4">
      <JSectionTitle id="lezioni" link={locked ? undefined : { href: "/my/study", label: "Tutte" }}>
        {title}
      </JSectionTitle>
      <ul className="-mx-4 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 @min-[860px]/home:grid-cols-4">
        {lessons.map((lesson, i) => {
          const label = shortTitle(lesson.title);
          // I video delle lezioni stanno in Impara: con la prova non attivata sono chiusi
          const closed = locked && lesson.href.startsWith(STUDY_HREF);
          const card = "group relative flex flex-col gap-1.5 rounded-[22px]";
          const content = (
            <>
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
                  {closed ? (
                    <Lock size={18} />
                  ) : (
                    <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor">
                      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                    </svg>
                  )}
                </span>
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[17px] font-bold leading-snug text-j-on-night [a:hover_&]:underline">
                  {label}
                  {closed && <span className="sr-only"> (chiusa)</span>}
                </span>
                <span className="text-[14px] text-j-on-night-muted">
                  {lesson.subject ? `${lesson.subject} · ${lesson.durationLabel}` : lesson.durationLabel}
                </span>
              </span>
            </>
          );
          return (
            <li key={lesson.id} className="w-[256px] shrink-0 snap-start md:w-auto">
              {closed ? (
                <div className={card}>{content}</div>
              ) : (
                <Link href={lesson.href} className={card}>
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
