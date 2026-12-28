"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { useId, useState } from "react";
import { EmailReminder } from "@/components/home/EmailReminder";
import { LINE_ACTION } from "@/components/home/lineStyle";
import { useDismiss } from "@/hooks/useDismiss";
import { useReadNotices } from "@/lib/homeNotices";
import type { HomeNotices } from "@/types/home";

/* =====================================================================
   La campanella in alto nella Home. Dentro ci va quello che può aspettare: quello che c'è da fare oggi resta nella Home.
   Si apre in un menu vicino all'icona, su telefono e computer. Il menu si aggancia al gruppo campanella + bustina
   (JHeader), che arriva al bordo destro: così sul telefono occupa tutta la larghezza.
   Il pallino di ogni notifica dice se è da leggere, e toccandolo cambia. Seguire una notifica la segna come letta.
   ===================================================================== */

export function NotificationBell({ notices, closeValue }: { notices: HomeNotices; closeValue: string | null }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [emailClosed, setEmailClosed] = useState(false);
  const { isRead, markRead, markUnread } = useReadNotices(notices);
  const close = () => setOpen(false);
  const ref = useDismiss<HTMLDivElement>(open, close);

  const list = notices.list.filter((n) => n.id !== "email" || !emailClosed);
  const unread = list.filter((n) => !isRead(n.id)).map((n) => n.id);

  return (
    <div ref={ref} className="shrink-0">
      <button
        type="button"
        aria-label={unread.length > 0 ? `Notifiche, ${unread.length} da leggere` : "Notifiche"}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={`relative flex size-12 cursor-pointer items-center justify-center rounded-full text-j-on-night transition-colors motion-reduce:transition-none ${
          open ? "bg-j-control-hover" : "bg-j-note hover:bg-j-note-solid"
        }`}
      >
        <Bell aria-hidden="true" size={22} />
        {unread.length > 0 && (
          <span aria-hidden="true" className="absolute right-2.5 top-2.5 size-3 rounded-full border-2 border-j-night bg-j-italian" />
        )}
      </button>

      {open && (
        <section
          id={id}
          aria-labelledby={`${id}-titolo`}
          className="absolute right-0 top-full z-30 mt-3 w-[min(24rem,calc(100vw-2rem))] rounded-j-note border border-white/20 bg-j-night p-3 shadow-j-paper"
        >
          <div className="flex min-h-11 items-center justify-between gap-3 pl-2">
            <h2 id={`${id}-titolo`} className="text-[17px] font-extrabold">
              Notifiche
            </h2>
            {unread.length > 0 && (
              <button type="button" onClick={() => markRead(...unread)} className={`${LINE_ACTION} text-[14px]`}>
                Segna tutte come lette
              </button>
            )}
          </div>
          {list.length === 0 ? (
            <p className="px-2 pb-4 pt-3 text-center text-[15px] text-j-on-night-muted">Nessuna novità</p>
          ) : (
            // Se non ci stanno tutte scorre l'elenco, non la pagina: sotto resta lo spazio per la barra del telefono
            <ul className="mt-1 flex max-h-[max(180px,calc(100dvh-270px))] flex-col gap-1.5 overflow-y-auto overscroll-contain">
              {list.map((n) => {
                const read = isRead(n.id);
                return (
                  <li
                    key={n.id}
                    className={`flex shrink-0 items-center rounded-j-control pr-1 text-[14px] ${
                      read ? "text-j-on-night-muted" : "bg-j-note-solid font-bold text-j-on-night"
                    }`}
                  >
                    <button
                      type="button"
                      aria-label={`${read ? "Segna come non letta" : "Segna come letta"}: ${n.text}`}
                      title={read ? "Segna come non letta" : "Segna come letta"}
                      onClick={() => (read ? markUnread(n.id) : markRead(n.id))}
                      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:-outline-offset-3"
                    >
                      <span
                        aria-hidden="true"
                        className={`size-2.5 rounded-full ${read ? "border-[1.5px] border-j-on-night-muted" : "bg-j-italian"}`}
                      />
                    </button>
                    <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-2">
                      {n.id === "email" ? (
                        <EmailReminder closeValue={closeValue} onAct={() => markRead(n.id)} onClose={() => setEmailClosed(true)} />
                      ) : (
                        <>
                          <p className="py-1">{n.text}</p>
                          {n.href && (
                            <Link
                              href={n.href}
                              onClick={() => {
                                markRead(n.id);
                                close();
                              }}
                              className={`${LINE_ACTION} ml-auto`}
                            >
                              {n.cta}
                            </Link>
                          )}
                        </>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
