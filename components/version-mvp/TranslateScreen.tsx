"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { AaButton } from "@/components/flow/AaButton";
import { Cream, FlowScreen, Label, PrimaryAction, RoundButton, StepBar, TertiaryAction } from "@/components/flow/Flow";
import { SENTENCES, TRANSLATE, TIME_UP, VERSION, VERSION_ROUTES as R, type Sentence } from "@/lib/mvp/versione";

/* =====================================================================
   Versione 3 · Traduce, con i suoi stati (mockup versione 07, 08, 09, 10 e 19 «computer»):
   - write: traduce la frase evidenziata in azzurro, sotto le 3 lampadine;
   - choose (3b «Sceglie un aiuto»): ha toccato una lampadina, nel testo si accendono le parole;
   - hint (3b «Legge l'aiuto»): ha toccato una parola, legge come cercarla sul vocabolario.
     La lampadina usata si spegne (tratteggiata); toccandola si rilegge senza consumarne altre.
   Il timer scende davvero: negli ultimi 3 minuti la barra è rossa, a zero si va a «Tempo scaduto».
   Da 1024px le due colonne della schermata «computer»: il testo a sinistra, la traduzione a destra.
   ===================================================================== */

export type TranslateMode = "write" | "choose" | "hint";

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Il latino della frase: nelle frasi attive le parole con l'aiuto diventano bottoni */
function Latin({
  sentence,
  lit,
  current,
  onWord,
}: {
  sentence: Sentence;
  lit: boolean;
  /** La parola di cui legge l'indizio: in notte */
  current?: string;
  onWord: (word: string) => void;
}) {
  const words = sentence.words ?? [];
  if ((!lit && !current) || words.length === 0) return <>{sentence.latin}</>;
  const shown = lit ? words.map((w) => w.word) : [current!];
  const parts = sentence.latin.split(new RegExp(`\\b(${shown.join("|")})\\b`));
  return (
    <>
      {parts.map((part, i) =>
        shown.includes(part) ? (
          lit ? (
            <button
              key={i}
              type="button"
              onClick={() => onWord(part)}
              className="rounded-[8px] bg-[#fff] px-[5px] py-0.5 font-bold text-j-ink [box-decoration-break:clone] hover:outline hover:outline-2 hover:outline-j-latin-ink"
            >
              {part}
            </button>
          ) : (
            <b key={i} className="rounded-[8px] bg-j-night px-[5px] py-0.5 text-white [box-decoration-break:clone]">
              {part}
            </b>
          )
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function TextCard({ active, mode, hintWord, onWord, label }: { active: number; mode: TranslateMode; hintWord?: string; onWord: (w: string) => void; label: ReactNode }) {
  return (
    <Cream as="section" className="flex flex-col gap-1 px-[22px] pb-3.5 pt-[18px] lg:h-full lg:px-[22px] lg:py-8">
      <Label tone="paper" className="lg:mb-3">
        {label}
      </Label>
      <ol className="flex flex-col gap-1.5">
        {SENTENCES.map((s, i) => {
          const on = i === active;
          return (
            <li
              key={s.n}
              aria-current={on ? "step" : undefined}
              className={`-mx-3 flex items-baseline gap-2.5 rounded-[14px] p-3 ${on ? "bg-j-latin" : ""}`}
            >
              <span className={`w-3.5 shrink-0 text-[14px] font-extrabold ${on ? "text-j-ink" : "text-j-ink-muted"}`}>{s.n}</span>
              <p lang="la" className="min-w-0 flex-1 text-[18px] leading-[1.45]">
                <Latin sentence={s} lit={on && mode === "choose"} current={on && mode === "hint" ? hintWord : undefined} onWord={onWord} />
              </p>
            </li>
          );
        })}
      </ol>
    </Cream>
  );
}

function Bulbs({
  used,
  selected,
  mode,
  onBulb,
}: {
  used: (string | null)[];
  selected: number | null;
  mode: TranslateMode;
  onBulb: (i: number) => void;
}) {
  const left = used.filter((u) => u === null).length;
  return (
    <div className="flex items-center gap-3.5">
      {used.map((word, i) => {
        const isUsed = word !== null;
        const isOn = selected === i && (mode === "choose" || mode === "hint");
        return (
          <button
            key={i}
            type="button"
            aria-pressed={isOn}
            aria-label={isUsed ? `Aiuto già usato: rileggi ${word}` : `Aiuto ${i + 1} di ${used.length}`}
            onClick={() => onBulb(i)}
            className={`flex size-16 shrink-0 items-center justify-center rounded-full text-[30px] leading-none lg:size-16 ${
              isUsed
                ? "border-2 border-dashed border-j-tertiary bg-transparent"
                : isOn
                  ? "bg-j-postit"
                  : "bg-j-control hover:bg-j-control-hover"
            }`}
          >
            <span aria-hidden="true" className={isUsed ? "opacity-45" : ""}>
              💡
            </span>
          </button>
        );
      })}
      <p className="flex-1 text-right text-[17px] font-bold">
        {left} {left === 1 ? "aiuto" : "aiuti"}
      </p>
    </div>
  );
}

/** La nota sotto le lampadine, con la punta verso quella toccata */
function Tip({ bulb, children }: { bulb: number; children: ReactNode }) {
  return (
    <div role="status" className="relative rounded-j-note bg-j-note-solid px-5 py-4">
      <span
        aria-hidden="true"
        className="absolute -top-2 size-5 rotate-45 rounded-[4px] bg-j-note-solid"
        style={{ left: 22 + bulb * 78 }}
      />
      <div className="relative flex flex-col gap-2">{children}</div>
    </div>
  );
}

export function TranslateScreen({
  initial,
  recovery = false,
}: {
  initial: { sentence: number; seconds: number; used: number[]; mode: TranslateMode };
  /** Dopo «Via al recupero»: 4 minuti per chiudere l'ultima frase */
  recovery?: boolean;
}) {
  const router = useRouter();
  const [active, setActive] = useState(recovery ? SENTENCES.length - 1 : initial.sentence);
  const [seconds, setSeconds] = useState(recovery ? TIME_UP.extraSeconds : initial.seconds);
  const [mode, setMode] = useState<TranslateMode>(initial.mode);
  // Per ogni lampadina la parola su cui è stata usata (dati di esempio: la prima su «remotis»)
  const [used, setUsed] = useState<(string | null)[]>(() =>
    Array.from({ length: TRANSLATE.helps }, (_, i) => (initial.used.includes(i) ? (SENTENCES[0].words?.[0].word ?? null) : null)),
  );
  const [selected, setSelected] = useState<number | null>(initial.mode === "write" ? null : 0);
  const [drafts, setDrafts] = useState(() => SENTENCES.map((s) => s.draft));

  useEffect(() => {
    if (seconds <= 0) {
      if (!recovery) router.push(R.timeUp);
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds, recovery, router]);

  const total = recovery ? TIME_UP.extraSeconds : TRANSLATE.totalSeconds;
  const timeUp = recovery || seconds <= TRANSLATE.redFromSeconds;
  const last = active === SENTENCES.length - 1;
  const sentence = SENTENCES[active];
  const hintWord = selected !== null ? used[selected] : null;
  const hint = sentence.words?.find((w) => w.word === hintWord) ?? SENTENCES.flatMap((s) => s.words ?? []).find((w) => w.word === hintWord);

  function onBulb(i: number) {
    setSelected(i);
    setMode(used[i] !== null ? "hint" : "choose");
  }
  function onWord(word: string) {
    if (selected === null) return;
    setUsed((u) => u.map((w, i) => (i === selected ? word : w)));
    setMode("hint");
  }
  function next() {
    setActive((a) => Math.min(a + 1, SENTENCES.length - 1));
    setMode("write");
    setSelected(null);
  }

  const step = `Frase ${active + 1} di ${SENTENCES.length}`;
  const stepBar = <StepBar value={total - seconds} max={total} label={step} timeUp={timeUp} />;
  const timer = (
    <p className="shrink-0 text-[15px] font-bold">
      <span aria-hidden="true">⏱ </span>
      <span className="sr-only">Tempo rimasto: </span>
      <span role="timer">{fmt(Math.max(0, seconds))}</span>
    </p>
  );
  const pause = <RoundButton kind="pause" label="Metti in pausa" href={R.rule} />;

  const answer = (
    <Cream className="flex flex-col gap-3 px-[18px] pb-[18px] pt-3.5 lg:px-[34px] lg:py-7">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`frase-${sentence.n}`} className="text-[14px] font-bold text-j-ink">
          Frase {sentence.n}
        </label>
        <textarea
          id={`frase-${sentence.n}`}
          rows={3}
          value={drafts[active]}
          onChange={(e) => setDrafts((d) => d.map((x, i) => (i === active ? e.target.value : x)))}
          className="w-full resize-none rounded-j-control border-2 border-j-latin-ink bg-[#fff] px-3.5 py-3 text-[18px] leading-[1.4] text-j-ink lg:min-h-[200px]"
        />
      </div>
    </Cream>
  );

  const tip =
    mode === "choose" && selected !== null ? (
      <Tip bulb={selected}>
        <p className="text-[17px] leading-snug">
          <b>{TRANSLATE.helpTip.strong}</b>
          {TRANSLATE.helpTip.rest}
        </p>
        <p className="text-[15px] leading-snug text-j-muted-soft">{TRANSLATE.helpTip.note}</p>
      </Tip>
    ) : mode === "hint" && selected !== null && hintWord ? (
      <Tip bulb={selected}>
        <p className="text-[17px] leading-snug">
          <b>{hintWord}</b>
          {hint?.lemma ? (
            <>
              : sul vocabolario cerca <b>{hint.lemma}</b>.
            </>
          ) : (
            // TODO (DOMANDE.md): indizio da scrivere
            ": indizio da scrivere."
          )}
        </p>
        {hint?.remember && <p className="text-[15px] leading-snug text-j-muted-soft">Da ricordare: {hint.remember}</p>}
        <p className="text-[15px] leading-snug text-j-muted-soft">{TRANSLATE.hintReread}</p>
      </Tip>
    ) : null;

  const primary = last ? (
    <PrimaryAction href={R.reread}>{TRANSLATE.finish}</PrimaryAction>
  ) : (
    <PrimaryAction onClick={next}>Frase {active + 2} →</PrimaryAction>
  );
  const skip = !last && <TertiaryAction onClick={next}>{TRANSLATE.skip}</TertiaryAction>;

  return (
    <FlowScreen wide gap="gap-3.5 lg:gap-6">
      {/* Testata: telefono */}
      <header className="flex items-center gap-3.5 lg:hidden">
        {pause}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2 text-[15px] font-bold">
            <p>{step}</p>
            {timer}
          </div>
          {stepBar}
        </div>
        <AaButton />
      </header>
      {/* Testata: computer */}
      <header className="hidden items-center gap-5 lg:flex">
        {pause}
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Label>{VERSION.work}</Label>
          <div className="flex items-center gap-4">
            <p className="shrink-0 text-[15px] font-bold">{step}</p>
            <div className="flex-1">{stepBar}</div>
            {timer}
          </div>
        </div>
        <AaButton />
      </header>

      <div className="flex flex-col gap-3.5 lg:grid lg:grid-cols-2 lg:items-start lg:gap-6">
        <div className="lg:h-full lg:min-h-[500px]">
          <TextCard active={active} mode={mode} hintWord={hintWord ?? undefined} onWord={onWord} label={
              <>
                <span className="lg:hidden">{VERSION.work}</span>
                <span className="hidden lg:inline">Testo</span>
              </>
            }
          />
        </div>
        <div className="flex flex-col gap-3.5 lg:gap-5">
          {answer}
          <div className="flex flex-col gap-[18px]">
            <Bulbs used={used} selected={selected} mode={mode} onBulb={onBulb} />
            {tip}
          </div>
        </div>
      </div>

      {/* Bottoni: telefono in fondo e in colonna, computer a destra in riga */}
      <div className="mt-auto flex flex-col items-center gap-2 pt-5 lg:hidden">
        {primary}
        {skip}
      </div>
      <div className="hidden items-center justify-end gap-6 lg:flex [&_a]:w-auto [&_button]:w-auto">
        {skip}
        <div className="w-44">{primary}</div>
      </div>
    </FlowScreen>
  );
}
