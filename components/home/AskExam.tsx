"use client";

import { useState } from "react";
import { Button } from "@/components/journal/Button";
import { Note } from "@/components/journal/Note";
import { HOME_LINKS } from "@/lib/home-links";
import { closeUntilTomorrow } from "@/lib/homeAnswers";

/** È l'app a chiedere, perché da soli non se lo segnano (flussi 2 e 9). «Non oggi» la nasconde fino a domani */
export function AskExam({ sunday, closeValue }: { sunday: boolean; closeValue: string | null }) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  return (
    <Note labelId="domanda-verifica" className="flex flex-col gap-5">
      <h2 id="domanda-verifica" className="text-balance text-[24px] font-extrabold leading-tight md:text-[28px]">
        {sunday ? "Hai verifiche o interrogazioni questa settimana o la prossima?" : "Ti hanno dato una verifica di latino oggi?"}
      </h2>
      <div className="flex flex-wrap items-center gap-3">
        <Button href={HOME_LINKS.reviewPlan}>
          Sì <span aria-hidden="true">→</span>
        </Button>
        <Button
          variant="secondary"
          className="!bg-j-control hover:!bg-j-control-hover"
          onClick={() => {
            setClosed(true);
            if (closeValue) closeUntilTomorrow("ask", closeValue);
          }}
        >
          {sunday ? "Per ora no" : "Non oggi"}
        </Button>
      </div>
    </Note>
  );
}
