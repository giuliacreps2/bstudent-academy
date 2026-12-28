"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ExamPostit, POSTIT_ACTIONS, POSTIT_TEXT, POSTIT_TITLE } from "@/components/home/ExamPostit";
import { Button } from "@/components/journal/Button";
import { HOME_LINKS } from "@/lib/home-links";
import { useExamNote } from "@/lib/examNotes";
import type { HomeExam } from "@/types/home";

/** Oggi niente ripasso: il foglietto della nota resta chiuso dietro un bottone, così il post-it dice una cosa sola */
export function RestPostit({ exam, label, title, text, review }: { exam: HomeExam; label: string; title: string; text: string; /** Il link a Ripassa */ review: string }) {
  const { note } = useExamNote(exam.id);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const written = !!note && (note.text !== "" || note.tags.length > 0);

  const show = () => {
    // Subito, dentro il tocco: altrimenti sul telefono la tastiera non si apre
    flushSync(() => setOpen(true));
    const note = root.current?.querySelector<HTMLElement>("[data-exam-note]");
    (written ? note : note?.querySelector("textarea"))?.focus();
  };

  const hide = () => {
    flushSync(() => setOpen(false));
    root.current?.querySelector<HTMLElement>("[data-open-note]")?.focus();
  };

  return (
    <div ref={root}>
      <ExamPostit exam={exam} label={label} note={open} onCloseNote={hide}>
        <h2 id="urgenza" className={POSTIT_TITLE}>
          {title}
        </h2>
        <p className={POSTIT_TEXT}>{text}</p>
        <div className={POSTIT_ACTIONS}>
          <Button href={HOME_LINKS.reviewPlan} surface="paper" variant="tertiary" className="-ml-2 self-start font-semibold">
            {review}
          </Button>
          {!open && (
            <Button
              surface="paper"
              variant="tertiary"
              data-open-note
              onClick={show}
              className="-ml-2 self-start font-semibold @min-[620px]:ml-0"
            >
              {written ? "Leggi la nota" : "Scrivi una nota"}
            </Button>
          )}
        </div>
      </ExamPostit>
    </div>
  );
}
