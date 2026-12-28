"use client";

import { useState } from "react";
import { TipBox } from "@/components/home/TipCard";
import { Button } from "@/components/journal/Button";
import { closeUntilTomorrow } from "@/lib/homeAnswers";
import type { HomeTip } from "@/types/home";

/** Ha una verifica, ma oggi niente ripasso: due proposte, se ne ha voglia. «No, riposo» le chiude fino a domani */
export function RestIdeas({ ideas, closeValue }: { ideas: HomeTip[]; closeValue: string | null }) {
  const [closed, setClosed] = useState(false);
  if (closed || ideas.length === 0) return null;
  return (
    <TipBox tips={ideas} title="Per oggi sei a posto." text="Vuoi fare qualcosa nel frattempo?">
      <div className="mt-3 flex justify-center @min-[600px]:-ml-2 @min-[600px]:justify-start">
        <Button
          variant="tertiary"
          className="font-semibold underline underline-offset-4"
          onClick={() => {
            setClosed(true);
            if (closeValue) closeUntilTomorrow("rest", closeValue);
          }}
        >
          No, riposo
        </Button>
      </div>
    </TipBox>
  );
}
