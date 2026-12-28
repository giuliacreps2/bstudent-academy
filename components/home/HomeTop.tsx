import { Lock } from "lucide-react";
import { ExamPostit, POSTIT_ACTIONS, POSTIT_TEXT, POSTIT_TITLE } from "@/components/home/ExamPostit";
import { AskExam } from "@/components/home/AskExam";
import { ExamOutcome } from "@/components/home/ExamOutcome";
import { FirstAccess } from "@/components/home/FirstAccess";
import { Button } from "@/components/journal/Button";
import { Highlight } from "@/components/journal/Highlight";
import { HOME_LINKS } from "@/lib/home-links";
import { ofDay, theExam, whenDay } from "@/lib/homeTop";
import type { HomeData, HomeExam, HomeSession } from "@/types/home";

/* =====================================================================
   La cosa che sta in alto nella Home: una sola. Quale, lo decide pickTop (lib/homeTop).
   Giallo per tutto quello che riguarda una verifica; note scure per le domande a chi non ne ha.
   ===================================================================== */

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const examName = (exam: HomeExam) => `${exam.kind} di ${exam.subject.toLowerCase()}`;

/** «Oggi traduci le [righe 7–12] della versione di Cesare.» → la parte fra quadre evidenziata col colore della materia */
function SessionWork({ session, subject }: { session: HomeSession; subject: string }) {
  const [before, marked, after] = session.what.split(/[[\]]/);
  return (
    <p className={POSTIT_TEXT}>
      {before}
      {marked && <Highlight subject={subject}>{marked}</Highlight>}
      {after}
    </p>
  );
}

export function HomeTop({ data }: { data: Pick<HomeData, "top" | "today" | "trialActive" | "closeValue"> }) {
  const { top, today, trialActive, closeValue } = data;

  switch (top.kind) {
    case "outcome":
      return <ExamOutcome exam={top.exam} label={`${examName(top.exam)} · ${whenDay(top.exam.dueDate, today)}`} />;

    case "today": {
      const { exam, session } = top;
      const oral = exam.kind === "interrogazione";
      return (
        <ExamPostit
          exam={exam}
          label={
            <span className="text-[15px] normal-case tracking-normal">
              Oggi: ripasso {session.n} di {session.total} per {theExam(exam)} {ofDay(exam.dueDate, today)}
            </span>
          }
        >
          <h2 id="urgenza" className={POSTIT_TITLE}>
            {exam.topic}
          </h2>
          <SessionWork session={session} subject={exam.subject} />
          <p className="mt-3 text-[15px] font-semibold text-j-ink-muted">
            {oral ? "Interrogazione" : "Versione"} · {session.duration}
          </p>
          <div className={POSTIT_ACTIONS}>
            {trialActive ? (
              <Button href={oral ? HOME_LINKS.interrogation : HOME_LINKS.version} surface="paper" className="!min-h-[52px]">
                Inizia il ripasso {session.n} <span aria-hidden="true">→</span>
              </Button>
            ) : (
              <p className="inline-flex min-h-[52px] items-center gap-2 text-[15px] font-bold">
                <Lock aria-hidden="true" size={17} /> Si apre con la prova
              </p>
            )}
            <Button href={HOME_LINKS.reviewPlan} surface="paper" variant="tertiary" className="font-semibold">
              I prossimi giorni
            </Button>
          </div>
        </ExamPostit>
      );
    }

    case "rest": {
      const { exam, next } = top;
      return (
        <ExamPostit exam={exam} label={`${examName(exam)} · ${whenDay(exam.dueDate, today)}`}>
          <h2 id="urgenza" className={POSTIT_TITLE}>
            {next ? `La prossima è ${whenDay(next.date, today)}.` : "I ripassi sono finiti."}
          </h2>
          <p className={POSTIT_TEXT}>
            {next ? `Ripasso ${next.n} di ${next.total}: ${exam.topic.toLowerCase()}. Per oggi sei a posto.` : `${capital(theExam(exam))} è ${whenDay(exam.dueDate, today)}.`}
          </p>
          <div className={POSTIT_ACTIONS}>
            <Button href={HOME_LINKS.reviewPlan} surface="paper" variant="tertiary" className="font-semibold @min-[620px]:-ml-2">
              I prossimi giorni
            </Button>
          </div>
        </ExamPostit>
      );
    }

    case "undated":
      return (
        <ExamPostit exam={top.exam} label={`${examName(top.exam)} · senza data`}>
          <h2 id="urgenza" className={POSTIT_TITLE}>
            Ti hanno detto quando?
          </h2>
          <p className={POSTIT_TEXT}>Quando c&apos;è il giorno, mettiamo in fila i ripassi.</p>
          <div className={POSTIT_ACTIONS}>
            <Button href={HOME_LINKS.addEvent} surface="paper" className="!min-h-[52px]">
              Sì, segno il giorno <span aria-hidden="true">→</span>
            </Button>
          </div>
        </ExamPostit>
      );

    case "first":
      return <FirstAccess trialActive={trialActive} />;

    case "ask":
      return <AskExam sunday={top.sunday} closeValue={closeValue} />;

    case "none":
      return null;
  }
}
