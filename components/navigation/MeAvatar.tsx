"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { Avatar } from "@/components/journal/Avatar";
import { BottomPanel } from "@/components/navigation/BottomPanel";
import { MeItems, MeMenu } from "@/components/navigation/MeMenu";
import { ME } from "@/components/navigation/navItems";
import { useDismiss } from "@/hooks/useDismiss";

/**
 * Il tondino con la foto nella Home: apre la lista «Io».
 * Sul telefono sale dal basso, come «Studia»; da 768px è un menu sotto il tondino.
 */
export function MeAvatar({
  showAdminLink = false,
  size,
  menu = "left",
}: {
  showAdminLink?: boolean;
  /** Diametro in px; senza, le misure della Home */
  size?: number;
  /** Da che parte del tondino si allinea il menu da 768px */
  menu?: "left" | "right";
}) {
  const menuId = useId();
  const [open, setOpen] = useState<"panel" | "menu" | null>(null);
  const close = () => setOpen(null);
  const ref = useDismiss<HTMLDivElement>(open === "menu", close);

  const className =
    "relative cursor-pointer rounded-full transition-opacity hover:opacity-85 motion-reduce:transition-none";
  const face = (size: number) => (
    <>
      <Avatar size={size} />
      {/* La freccetta dice che il tondino si apre: solo sul telefono */}
      <span
        aria-hidden="true"
        className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full border-2 border-j-night bg-j-on-night text-j-night md:hidden"
      >
        <ChevronDown size={14} strokeWidth={3} />
      </span>
    </>
  );

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-label="Io, il tuo account"
        aria-haspopup="dialog"
        onClick={() => setOpen("panel")}
        className={`${className} block md:hidden`}
      >
        {face(size ?? 62)}
      </button>
      <button
        type="button"
        aria-label="Io, il tuo account"
        aria-expanded={open === "menu"}
        aria-controls={menuId}
        onClick={() => setOpen(open === "menu" ? null : "menu")}
        className={`${className} hidden md:block`}
      >
        {face(size ?? 70)}
      </button>
      {open === "menu" && (
        <MeMenu id={menuId} showAdminLink={showAdminLink} onClose={close} className={`absolute top-full z-30 mt-3 ${menu === "right" ? "right-0" : "left-0"}`} />
      )}

      <BottomPanel open={open === "panel"} onClose={close} title={ME.label}>
        <MeItems showAdminLink={showAdminLink} onSelect={close} />
      </BottomPanel>
    </div>
  );
}
