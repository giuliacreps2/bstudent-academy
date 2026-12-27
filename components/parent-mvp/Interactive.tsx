"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { PButton } from "@/components/parent-mvp/Parent";
import { CHAT, PLANS, type Faq } from "@/lib/mvp/genitore";

/* Le parti che si toccano nelle pagine del genitore: la chat dei dubbi, la scelta del prezzo,
   gli interruttori dei consensi, le risposte a fine beta, la classe. Niente viene salvato (TODO backend). */

const words = (x: string) => x.toLowerCase().split(/[^a-zàèéìòù]+/).filter((p) => p.length > 3 || p === "ai");

/**
 * Genitore 2 e 7b · I dubbi: tocca una domanda o la scrive. Come nel mockup la risposta è quella con più parole
 * in comune; nell'app la sceglierà l'AI tra le risposte scritte da Giulia. Se non c'è: «Scrivici».
 */
export function FaqChat({ faq, first }: { faq: Faq[]; first?: number }) {
  const [said, setSaid] = useState<{ i: number; q: string; a: string; none: boolean }[]>(
    first === undefined ? [] : [{ i: first, q: faq[first][0], a: faq[first][1], none: false }],
  );
  const [text, setText] = useState("");
  function send(e: FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    const mine = words(t);
    let k = -1;
    let best = 0;
    faq.forEach(([q, a], i) => {
      const n = words(`${q} ${a}`).filter((p) => mine.some((c) => c.slice(0, 5) === p.slice(0, 5))).length;
      if (n > best) {
        best = n;
        k = i;
      }
    });
    setSaid((s) => [...s, { i: k, q: t, a: k < 0 ? CHAT.noAnswer : faq[k][1], none: k < 0 }]);
    setText("");
  }
  const rest = faq.map(([q, a], i) => ({ q, a, i })).filter((d) => !said.some((s) => s.i === d.i));
  return (
    <div className="flex flex-col gap-[22px] px-5 pb-2 pt-[22px]">
      <ol aria-live="polite" className="flex flex-col gap-4">
        {said.map((m, n) => (
          <li key={n} className="flex flex-col gap-2.5">
            <p className="max-w-[85%] self-end rounded-[20px_20px_5px_20px] bg-[#3A2066] px-[17px] py-[13px] text-[17px] font-bold text-white">{m.q}</p>
            <p className="max-w-[90%] self-start rounded-[20px_20px_20px_5px] bg-[#F1EBF9] px-[17px] py-[13px] text-[17px] leading-snug">
              {m.a}
              {m.none && (
                <>
                  {" "}
                  {/* TODO (DOMANDE.md): dove porta «Scrivici» */}
                  <a href="#" className="font-bold text-[#3A2066]">
                    {CHAT.write}
                  </a>
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
      {rest.length > 0 && (
        <ul className="flex flex-wrap gap-2.5">
          {rest.map((d) => (
            <li key={d.i}>
              <button
                type="button"
                onClick={() => setSaid((s) => [...s, { i: d.i, q: d.q, a: d.a, none: false }])}
                className="min-h-11 rounded-full border-2 border-[#3A2066] bg-white px-4 py-2 text-left text-[16px] font-bold text-[#3A2066] hover:bg-[#F4EFFB]"
              >
                {d.q}
              </button>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={send} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label={CHAT.placeholder}
          placeholder={CHAT.placeholder}
          className="h-[52px] min-w-0 flex-1 rounded-full border-2 border-[#8C7DA0] bg-white px-5 text-[17px] text-[#17112D] outline-none placeholder:text-[#8C7DA0] focus-visible:border-[#3A2066]"
        />
        <button type="submit" aria-label="Invia" className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#3A2066] text-[20px] font-bold text-white">
          ↑
        </button>
      </form>
      <p className="text-center text-[16px] text-[#5A5070]">
        {CHAT.notFound}{" "}
        <a href="#" className="font-bold text-[#3A2066]">
          {CHAT.write}
        </a>
      </p>
    </div>
  );
}

/** Genitore 5b e 13b · Il doppio prezzo: annuale in giallo, mensile in bianco */
export function PlanPicker({ initial, href, cta, children }: { initial: "y" | "m" | null; href: string; cta: string; children?: ReactNode }) {
  const [v, setV] = useState(initial);
  const plans = [
    { k: "y" as const, ...PLANS.yearly, bg: "#F7E9A9", big: 76, noteTone: "text-[#17112D]" },
    { k: "m" as const, ...PLANS.monthly, bg: "#FFFFFF", big: 44, noteTone: "text-[#5A5070]" },
  ];
  return (
    <>
      <div className="flex flex-1 flex-col">
        <div role="radiogroup" aria-label="Abbonamento" className="flex flex-col gap-3.5 px-5 pt-5">
          {plans.map((p) => {
            const on = v === p.k;
            return (
              <button
                key={p.k}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setV(p.k)}
                className="flex w-full flex-col items-start rounded-[28px] border-4 px-5 py-[18px] text-left"
                style={{ background: p.bg, borderColor: on ? "#3A2066" : p.k === "y" ? "#F7E9A9" : "#DDD3EC" }}
              >
                <span className="flex w-full items-center justify-between gap-3">
                  <span className="text-[19px] font-extrabold">{p.name}</span>
                  <span aria-hidden="true" className="flex size-[26px] items-center justify-center rounded-full border-[3px] border-[#3A2066] p-1">
                    <span className="size-full rounded-full" style={{ background: on ? "#3A2066" : "transparent" }} />
                  </span>
                </span>
                <span className="flex items-baseline gap-2">
                  <span className="font-extrabold leading-none tracking-[-0.02em]" style={{ fontSize: p.big }}>
                    {p.price}
                  </span>
                  <span className="text-[18px] font-bold">{p.per}</span>
                </span>
                <span className={`text-[16px] ${p.noteTone}`}>{p.note}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3 px-6 pt-5">
          <p aria-hidden="true" className="text-[26px]">
            💡
          </p>
          <p className="text-[17px] font-bold">{PLANS.tip}</p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-2.5 px-5 pt-5">
        <PButton href={href} disabled={!v}>
          {cta}
        </PButton>
        {children}
      </div>
    </>
  );
}

function Switch({ on, label, onChange, disabled = false }: { on: boolean; label: string; onChange: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`flex h-9 w-[60px] shrink-0 items-center rounded-full border-2 p-[3px] ${on ? "justify-end border-[#3A2066] bg-[#3A2066]" : disabled ? "justify-start border-[#CDC5DA] bg-transparent" : "justify-start border-[#8C7DA0] bg-transparent"}`}
    >
      <span className={`size-[26px] rounded-full ${on ? "bg-white" : disabled ? "bg-[#CDC5DA]" : "bg-[#8C7DA0]"}`} />
    </button>
  );
}

/**
 * Genitore 7 e 12c · I consensi, uno per riga con l'interruttore, dentro `card` (con `head` sopra).
 * `middle` sta tra la scheda e i bottoni. `requiredFirst`: senza il primo non si va avanti.
 */
export function ConsentList({
  items,
  initial,
  cta,
  href,
  requiredFirst = false,
  dashed = false,
  card,
  head,
  middle,
  children,
}: {
  items: { title: string; text: string; required?: string; needs?: number }[];
  initial: boolean[];
  cta: string;
  href: string;
  requiredFirst?: boolean;
  /** Righe tratteggiate tra i consensi (Genitore 7) */
  dashed?: boolean;
  card: string;
  head?: ReactNode;
  middle?: ReactNode;
  children?: ReactNode;
}) {
  const [on, setOn] = useState(initial);
  return (
    <>
      <div className={card}>
        {head}
        <ul className={`flex flex-col divide-[#DDD3EC] ${dashed ? "divide-y-2 divide-dashed" : "divide-y"}`}>
          {items.map((it, i) => {
            // `needs`: si accende solo se è acceso quell'altro (le foto per l'AI servono le foto)
            const off = it.needs !== undefined && !on[it.needs];
            return (
            <li key={it.title} className={`flex items-center gap-4 py-[18px] first:pt-0 last:pb-0 ${off ? "opacity-45" : ""}`}>
              <div className="flex flex-1 flex-col gap-1">
                <p className="text-[18px] font-bold leading-snug">{it.title}</p>
                <p className="text-[16px] leading-snug text-[#5A5070]">{it.text}</p>
                {it.required && <p className="text-[14px] font-bold">{it.required}</p>}
              </div>
              <Switch
                on={on[i] && !off}
                disabled={off}
                label={it.title}
                onChange={() => setOn((o) => o.map((x, j) => (j === i ? !x : x)).map((x, j) => (items[j].needs === i && o[i] ? false : x)))}
              />
            </li>
            );
          })}
        </ul>
      </div>
      {middle}
      <div className="mt-auto flex flex-col items-center gap-2.5 pt-5">
        <PButton href={href} disabled={requiredFirst && !on[0]}>
          {cta}
        </PButton>
        {children}
      </div>
    </>
  );
}

/** Genitore 13 · fine beta: «Scegli tutto quello che hai notato». «Non è cambiato niente» toglie le altre */
export function ChangesPicker({ options, cta, href }: { options: string[]; cta: string; href: string }) {
  const [v, setV] = useState<number[]>([]);
  const none = options.length - 1;
  return (
    <>
      <ul className="flex flex-col gap-2.5 px-5 pt-6">
        {options.map((n, i) => {
          const on = v.includes(i);
          return (
            <li key={n}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setV(on ? v.filter((x) => x !== i) : i === none ? [none] : [...v.filter((x) => x !== none), i])}
                className={`min-h-[52px] w-full rounded-[20px] px-[22px] py-2.5 text-left text-[18px] font-bold ${on ? "bg-[#3A2066] text-white" : "bg-white text-[#17112D]"}`}
              >
                {n}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-auto flex flex-col items-center gap-2.5 px-5 pt-5">
        <PButton href={href} disabled={v.length === 0}>
          {cta}
        </PButton>
      </div>
    </>
  );
}

/** Prima volta 2 · la classe, una sola */
export function ClassPicker({ label, classes, initial }: { label: string; classes: string[]; initial: number }) {
  const [c, setC] = useState(initial);
  return (
    <div className="flex flex-col gap-2.5">
      <p id="classe" className="text-[15px] font-bold">
        {label}
      </p>
      <div role="radiogroup" aria-labelledby="classe" className="flex flex-wrap gap-2.5">
        {classes.map((n, i) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={i === c}
            onClick={() => setC(i)}
            className={`min-h-12 rounded-full border-2 border-[#3A2066] px-5 text-[17px] font-bold ${i === c ? "bg-[#3A2066] text-white" : "bg-white text-[#3A2066]"}`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Prima volta 3 · «Copia il link» */
export function CopyLink({ label }: { label: string }) {
  const [done, setDone] = useState(false);
  return (
    <PButton
      tone="white"
      onClick={() => {
        // TODO (backend): il link vero dell'invito
        navigator.clipboard?.writeText(window.location.origin + "/register").catch(() => {});
        setDone(true);
      }}
    >
      <span aria-live="polite">{done ? "Link copiato" : label}</span>
    </PButton>
  );
}
