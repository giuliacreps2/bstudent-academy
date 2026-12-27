"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { Bustina } from "@/components/journal/Bustina";
import { DICE, END, EXERCISES, LESSON_ROUTES as R } from "@/lib/mvp/studia";

/* Le parti che si toccano in Studia: le parole del libro, il dado, la bustina finale, le liste. */

/** Studia 2b · tocca una parola e si apre la spiegazione (una alla volta) */
export function Glossary({ list, open }: { list: { word: string; meaning?: string }[]; open: number }) {
  const [o, setO] = useState<number | null>(open);
  return (
    <ul className="flex flex-col gap-2.5">
      {list.map((w, i) => {
        const on = o === i;
        return (
          <li key={w.word}>
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setO(on ? null : i)}
              className={`flex w-full flex-col gap-2.5 text-left ${on ? "rounded-[24px] bg-[#F8E4EE] px-[22px] pb-6 pt-5 text-j-ink" : "min-h-16 justify-center rounded-[20px] bg-j-note-solid px-[22px]"}`}
            >
              <span className="flex w-full items-center justify-between gap-3">
                <span className={on ? "text-[30px] font-extrabold" : "text-[20px] font-bold"}>{w.word}</span>
                <span aria-hidden="true" className={on ? "text-[16px]" : "text-[20px]"}>
                  {on ? "▴" : "▾"}
                </span>
              </span>
              {on && w.meaning && <span className="text-[19px] font-semibold leading-snug">{w.meaning}</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/** Studia 10b e 10c · il dado: vola per un attimo, poi esce uno dei tre esercizi */
export function DiceRoll({ initial }: { initial?: number }) {
  const [phase, setPhase] = useState<"ready" | "fly" | "out">(initial === undefined ? "ready" : "out");
  const [n, setN] = useState(initial ?? 0);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const out = phase === "out";
  const e = EXERCISES[n];
  function roll() {
    if (phase === "fly") return;
    setPhase("fly");
    t.current = setTimeout(() => {
      setN(Math.floor(Math.random() * 3));
      setPhase("out");
    }, 1400);
  }
  return (
    <>
      <div aria-live="polite" className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
        <p aria-hidden="true" className={`text-[110px] leading-none ${phase === "fly" ? "j-wiggle" : ""}`}>
          {out ? e.emoji : DICE.emoji}
        </p>
        <h1 className="text-[34px] font-extrabold leading-tight">{out ? e.title : DICE.title}</h1>
        <p className="text-[18px] text-j-muted-soft">{out ? e.text : DICE.text}</p>
      </div>
      <div className="flex flex-col items-center gap-2 pt-5">
        {out ? (
          <Link href={e.href} className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#F0B4D0] text-[17px] font-bold text-j-ink no-underline">
            {DICE.start}
          </Link>
        ) : (
          <button type="button" onClick={roll} disabled={phase === "fly"} className="min-h-[52px] w-full rounded-full bg-[#F0B4D0] text-[17px] font-bold text-j-ink">
            {DICE.roll}
          </button>
        )}
        <TertiaryAction href={R.exercise}>{DICE.choose}</TertiaryAction>
      </div>
    </>
  );
}

/** Studia 11 · la bustina: «Strappala» (o un tocco sulla bustina) e trema, si apre, esce il tempio */
export function EndPack() {
  const [phase, setPhase] = useState<"closed" | "shake" | "out">("closed");
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const out = phase === "out";
  const text = out ? END.open : END.closed;
  function open() {
    if (phase !== "closed") return;
    setPhase("shake");
    t.current = setTimeout(() => {
      try {
        navigator.vibrate?.([20, 30, 60]);
      } catch {}
      setPhase("out");
    }, 540);
  }
  return (
    <>
      <div className="flex flex-col items-center gap-3 text-center">
        {out ? (
          <p aria-hidden="true" className="j-rise flex h-[220px] items-center text-[150px] leading-none">
            {END.sticker}
          </p>
        ) : (
          <button type="button" aria-label="Strappa la bustina" onClick={open} className={`rotate-[-3deg] ${phase === "shake" ? "j-wiggle" : ""}`}>
            <Bustina width={150} label="La bustina, chiusa" />
          </button>
        )}
        <h1 aria-live="polite" className="pt-4 text-[34px] font-extrabold leading-tight">
          {text.title}
        </h1>
        <p className="text-[18px] text-j-muted-soft">{text.text}</p>
      </div>
      <div className="flex flex-col gap-2.5 pt-6">
        <p className="text-[16px] font-bold text-j-muted-soft">{END.next}</p>
        {END.topics.map((x) => (
          // TODO (DOMANDE.md): le lezioni collegate non ci sono ancora: per ora riportano al percorso
          <Link key={x.title} href={R.path} className="flex min-h-[82px] items-center gap-3.5 rounded-[22px] bg-j-note-solid px-[22px] py-2 text-[#fff] no-underline hover:bg-j-control">
            <span className="flex flex-1 flex-col">
              <b className="text-[18px]">{x.title}</b>
              <span className="text-[15px] text-j-muted-soft">{x.text}</span>
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
      <div className="mt-auto flex flex-col items-center gap-2 pt-5">
        {out ? (
          <>
            <PrimaryAction href={R.diaryEdit}>{END.stick}</PrimaryAction>
            <TertiaryAction href={R.diary}>{END.stickLater}</TertiaryAction>
          </>
        ) : (
          <>
            <PrimaryAction onClick={open}>{END.tear}</PrimaryAction>
            <TertiaryAction href={R.diary}>{END.later}</TertiaryAction>
          </>
        )}
      </div>
    </>
  );
}

/** Le liste di parole: solo la parola latina e la traduzione. `test`: la traduzione si scopre con «Controlla» */
export function WordTable({
  rows,
  latin,
  italian,
  more,
  test,
}: {
  rows: [string, string][];
  latin: string;
  italian: string;
  more?: string;
  test?: { check: string; shown: number };
}) {
  const [shown, setShown] = useState<number[]>(test ? Array.from({ length: test.shown }, (_, i) => i) : []);
  const [moreOpen, setMoreOpen] = useState(false);
  return (
    <div className="rounded-[28px] bg-j-paper px-5 pb-1.5 pt-3.5 text-j-ink shadow-j-paper">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-[rgba(42,33,64,.15)] text-left text-[12px] font-extrabold uppercase tracking-[0.1em] text-j-ink-muted">
            <th className="w-[42%] pb-3 font-extrabold">{latin}</th>
            <th className="w-[12%]" aria-hidden="true" />
            <th className="pb-3 font-extrabold">{italian}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b], i) => {
            const hidden = test && !shown.includes(i);
            return (
              <tr key={a} className="border-b border-[rgba(42,33,64,.15)] last:border-b-0">
                <td className="py-4 text-[21px]">{a}</td>
                <td aria-hidden="true" className="text-center text-[21px] font-bold text-j-ink-muted">
                  =
                </td>
                <td className="py-2">
                  {hidden ? (
                    <button
                      type="button"
                      onClick={() => setShown((s) => [...s, i])}
                      aria-label={`${test.check}: ${a}`}
                      className="flex h-10 w-full items-center rounded-[12px] bg-[rgba(42,33,64,.1)] px-3 text-left text-[16px] font-bold text-j-ink-muted"
                    >
                      {test.check}
                    </button>
                  ) : (
                    <span className="text-[23px] font-extrabold">{b}</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {more && (
        <div className="border-t border-[rgba(42,33,64,.15)] pb-2.5 pt-3.5">
          {/* TODO (DOMANDE.md): paradigmi, genitivo e genere non sono nei mockup */}
          <button type="button" aria-expanded={moreOpen} onClick={() => setMoreOpen((o) => !o)} className="min-h-11 text-[16px] font-bold">
            {more}
          </button>
        </div>
      )}
    </div>
  );
}
