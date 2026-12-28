import { ExamPostit, POSTIT_ACTIONS, POSTIT_TEXT, POSTIT_TITLE } from "@/components/home/ExamPostit";
import { AskExam } from "@/components/home/AskExam";
import { ExamOutcome } from "@/components/home/ExamOutcome";
import { FirstAccess } from "@/components/home/FirstAccess";
import { RestPostit } from "@/components/home/RestPostit";
import { RestIdeas } from "@/components/home/RestIdeas";
import { TipBox } from "@/components/home/TipCard";
import { Button } from "@/components/journal/Button";
import { Highlight } from "@/components/journal/Highlight";
import { LockedPill } from "@/components/journal/LockedPill";
import { HOME_LINKS } from "@/lib/home-links";
import { ofDay, theExam, whenDay } from "@/lib/homeTop";
import type { HomeData, HomeExam, HomeSession } from "@/types/home";

/* =====================================================================
   La cosa che sta in alto nella Home: una sola. Quale, lo decide pickTop (lib/homeTop).
   Sotto, il consiglio o le proposte quando oggi non c'è altro da fare.
   Quello che comanda è sempre un post-it giallo; le proposte sotto stanno sempre in un TipBox.
   ===================================================================== */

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

export function HomeTop({
  data,
}: {
  data: Pick<HomeData, "top" | "today" | "trialActive" | "closeValue" | "tip" | "ideas" | "episode">;
}) {
  const { top, today, trialActive, closeValue, tip, ideas, episode } = data;

  switch (top.kind) {
    case "outcome":
      return (
        <ExamOutcome exam={top.exam} episode={episode} label={`${examName(top.exam)} · ${whenDay(top.exam.dueDate, today)}`} />
      );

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
              <LockedPill />
            )}
            <Button href={HOME_LINKS.reviewPlan} surface="paper" variant="tertiary" className="font-semibold">
              I prossimi giorni
            </Button>
          </div>
        </ExamPostit>
      );
    }

    case "rest": {
      const { exam, next, tomorrow } = top;
      let title = "I ripassi sono finiti.";
      if (tomorrow) title = `Oggi riposo, domani c'è ${theExam(exam)}.`;
      else if (next) title = `Il prossimo ripasso è ${whenDay(next.date, today)}.`;
      return (
        <>
          <RestPostit
            exam={exam}
            label={`${whenDay(exam.dueDate, today)} · ${examName(exam)}`}
            title={title}
            // Ne ha ancora in programma: si guardano quelli. Se no, può farne uno in più
            review={next && !tomorrow ? "I prossimi giorni" : "Vuoi fare un ultimo ripasso?"}
            text={next && !tomorrow ? `Ripasso ${next.n} di ${next.total}: ${exam.topic.toLowerCase()}.` : exam.topic}
          />
          <RestIdeas ideas={ideas} closeValue={closeValue} />
        </>
      );
    }

    case "undated":
      return (
        <>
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
          <TipBox tips={[tip]} />
        </>
      );

    case "first":
      return <FirstAccess trialActive={trialActive} episode={episode} />;

    case "ask":
      return <AskExam sunday={top.sunday} tip={tip} closeValue={closeValue} />;

    case "none":
      return <TipBox tips={[tip]} />;
  }
}
