"use client";

import { useState } from "react";
import { Button } from "@/components/journal/Button";
import { Confetti } from "@/components/journal/Confetti";

/** Solo per la vetrina: fa partire la festa */
export function ConfettiDemo() {
  const [fire, setFire] = useState(0);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="secondary" onClick={() => setFire((n) => n + 1)}>
        🎉 Prova la festa
      </Button>
      <p className="text-[14px] text-j-on-night-muted">Con la riduzione del movimento attiva non parte.</p>
      <Confetti fire={fire} />
    </div>
  );
}
