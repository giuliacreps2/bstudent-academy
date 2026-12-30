"use client";

import { useState } from "react";
import { Button } from "@/components/journal/Button";
import { PrimaryAction } from "@/components/flow/Flow";
import { Popup } from "@/components/flow/Popup";

/** Il pop-up comune, con i testi del mockup Versione 3d */
export function PopupDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button aria-haspopup="dialog" onClick={() => setOpen(true)}>
        Apri il pop-up
      </Button>
      <Popup
        open={open}
        onClose={() => setOpen(false)}
        title="Meglio una torta brutta che una a metà. Ce lo insegna Harry Potter"
      >
        <div className="flex flex-col gap-1">
          <h3 className="text-[19px] font-extrabold">Brutta, ma intera</h3>
          <p className="text-[16px] text-j-muted-soft">
            Hai scritto la frase a intuito. Qualche punto lo prendi.
          </p>
        </div>
        <PrimaryAction onClick={() => setOpen(false)}>Ho capito</PrimaryAction>
      </Popup>
    </>
  );
}
