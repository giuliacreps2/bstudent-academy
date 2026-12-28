"use client";

import { useEffect, useRef } from "react";

/**
 * Chiude un menu aperto con Esc (il focus torna al bottone che lo apre), con un clic fuori
 * o quando il focus esce. Il ref va sull'elemento che contiene bottone e menu.
 */
export function useDismiss<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const root = ref.current;
    if (!open || !root) return;
    const outside = (target: EventTarget | null) => target instanceof Node && !root.contains(target);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close.current();
      root.querySelector<HTMLElement>("[aria-expanded]")?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (outside(e.target)) close.current();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (outside(e.relatedTarget)) close.current();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [open]);

  return ref;
}
