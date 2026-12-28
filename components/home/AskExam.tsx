"use client";

import { useState } from "react";
import { TipBox } from "@/components/home/TipCard";
import { Button } from "@/components/journal/Button";
import { PostIt } from "@/components/journal/PostIt";
import { HOME_LINKS } from "@/lib/home-links";
import { closeUntilTomorrow } from "@/lib/homeAnswers";
import type { HomeTip } from "@/types/home";

/**
 * È l'app a chiedere, perché da soli non se lo segnano (flussi 2 e 9). «Non oggi» la nasconde fino a domani.
 * Il consiglio sta sotto; di domenica compare solo dopo «Non oggi», così prima c'è una cosa sola.
 */
export function AskExam({ sunday, tip, closeValue }: { sunday: boolean; tip: HomeTip; closeValue: string | null }) {
  const [closed, setClosed] = useState(false);
  if (closed) return <TipBox tips={[tip]} />;
  return (
    <>
      <PostIt labelledBy="domanda-verifica">
        <h2 id="domanda-verifica" className="text-balance text-[24px] font-extrabold leading-tight md:text-[28px]">
          {sunday ? "Organizziamo insieme la tua settimana?" : "Ti hanno dato una verifica di latino oggi?"}
        </h2>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button href={HOME_LINKS.reviewPlan} surface="paper">
            Sì <span aria-hidden="true">→</span>
          </Button>
          <Button
            surface="paper"
            variant="tertiary"
            className="font-semibold"
            onClick={() => {
              setClosed(true);
              if (closeValue) closeUntilTomorrow("ask", closeValue);
            }}
          >
            Non oggi
          </Button>
        </div>
      </PostIt>
      {!sunday && <TipBox tips={[tip]} />}
    </>
  );
}
