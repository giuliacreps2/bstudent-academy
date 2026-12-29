"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FlowHeader, FlowScreen, PrimaryAction } from "@/components/flow/Flow";
import { LINE, LINE_LABEL, LINE_NUMBER, LinedSheet } from "@/components/flow/LinedSheet";
import { BlankWarning } from "@/components/version/BlankWarning";
import { MarkedText, bare, moveMarks, wordsOf, type Highlight, type Marks, type WordMark } from "@/components/version/MarkedText";
import { Palette, type Tool } from "@/components/version/Palette";
import { TimerRing } from "@/components/version/TimerRing";
import { FLOW_ROUTES as R, SENTENCES, TRANSLATE, VERSION } from "@/lib/mvp/versionFlow";

/* =====================================================================
   Versione 3 · Traduce (Giulia, 29/12/2026): un foglio bianco a righe, come un quaderno.
   - Da computer a sinistra il latino e a destra la traduzione, frase accanto a frase; sul telefono si scrive sotto ogni frase.
   - Tavolozza (Palette): matita, evidenziatore e gomma lavorano sul latino e sulla traduzione; la lampadina solo sul latino,
     e l'indizio resta sul foglio come un bigliettino.
   - Il tempo è un anello (TimerRing): finito diventa rosso, ma si può continuare.
   - «Ho finito» con delle righe vuote apre l'avviso (BlankWarning).
   TODO (backend): salvare testo, segni e aiuti usati; oggi uscendo dalla pagina si perdono.
   ===================================================================== */

/** Dove sta un segno: la frase e se è il latino o la traduzione */
type Side = "latin" | "text";
type Spot = { side: Side; sentence: number; word: number };

export function TranslateScreen({ initialSeconds }: { initialSeconds: number }) {
  const router = useRouter();
  const [seconds, setSeconds] = useState(initialSeconds);
  const [active, setActive] = useState(0);
  const [tool, setTool] = useState<Tool>("write");
  const [color, setColor] = useState<Highlight>("yellow");
  const [texts, setTexts] = useState(() => SENTENCES.map((s) => s.draft));
  const [marks, setMarks] = useState<Record<Side, Marks[]>>(() => ({ latin: SENTENCES.map(() => ({})), text: SENTENCES.map(() => ({})) }));
  /** Le parole su cui ha usato un aiuto */
  const [helped, setHelped] = useState<string[]>([]);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [warning, setWarning] = useState(false);
  const fields = useRef<(HTMLTextAreaElement | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const writing = tool === "write";
  const helpsLeft = TRANSLATE.helps - helped.length;
  const blank = SENTENCES.filter((_, i) => !texts[i].trim());

  function pick(next: Tool) {
    setTool(next);
    setSpot(null);
  }
  function change({ side, sentence, word }: Spot, edit: (mark: WordMark) => WordMark) {
    setMarks((all) => ({ ...all, [side]: all[side].map((m, i) => (i === sentence ? { ...m, [word]: edit(m[word] ?? {}) } : m)) }));
  }
  function onTap(at: Spot, word: string) {
    if (tool === "marker") change(at, (m) => ({ ...m, color: m.color === color ? undefined : color }));
    if (tool === "eraser") change(at, () => ({}));
    if (tool === "pencil") {
      change(at, (m) => ({ ...m, pencil: true }));
      setSpot(at);
    }
    if (tool === "help") setHelped((h) => [...h, bare(word)]);
  }
  function onText(i: number, value: string) {
    setMarks((all) => ({ ...all, text: all.text.map((m, k) => (k === i ? moveMarks(m, texts[i], value) : m)) }));
    setTexts((all) => all.map((t, k) => (k === i ? value : t)));
  }
  function finish() {
    // TODO (backend): alla consegna il backend ripete il controllo e risponde con le frasi vuote
    if (blank.length > 0) setWarning(true);
    else router.push(R.reread);
  }
  function backToWrite() {
    setWarning(false);
    pick("write");
    // Dopo la chiusura il focus torna a «Ho finito»: poi va alla prima frase vuota
    const first = SENTENCES.indexOf(blank[0]);
    setTimeout(() => fields.current[first]?.focus());
  }

  /** Quello che cambia nel testo con lo strumento in mano */
  function tools(side: Side, sentence: number) {
    const hints = SENTENCES[sentence].words ?? [];
    const lit = (w: string) => tool === "help" && side === "latin" && helpsLeft > 0 && !helped.includes(bare(w)) && hints.some((h) => h.word === bare(w));
    const at = (word: number) => ({ side, sentence, word });
    return {
      marks: marks[side][sentence],
      selected: spot?.side === side && spot.sentence === sentence ? spot.word : undefined,
      canTap: writing ? undefined : tool === "help" ? lit : () => true,
      isLit: lit,
      onTap: (i: number, word: string) => onTap(at(i), word),
      onDrag: tool === "marker" ? (i: number) => change(at(i), (m) => ({ ...m, color })) : undefined,
    };
  }

  const spotText = spot && (spot.side === "latin" ? SENTENCES[spot.sentence].latin : texts[spot.sentence]);

  return (
    <FlowScreen
      header={
        // Sul telefono il tempo resta in vista mentre si scorre
        <div className="z-20 max-md:sticky max-md:-top-2.5 max-md:-mx-4 max-md:-mt-4 max-md:bg-j-night/85 max-md:px-4 max-md:pb-1.5 max-md:pt-4 max-md:backdrop-blur-md">
          <FlowHeader
            aa
            lead={{ kind: "pause", label: "Metti in pausa", href: R.rule }}
            center={
              <div className="flex items-center justify-between gap-3">
                <h1 className="line-clamp-2 min-w-0 text-[17px] font-extrabold leading-tight!">{VERSION.title}</h1>
                <TimerRing seconds={seconds} total={TRANSLATE.totalSeconds} />
              </div>
            }
          />
        </div>
      }
    >
      <LinedSheet className="relative">
        {/* La piega del quaderno, fra le due pagine */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-14 -translate-x-1/2 bg-[linear-gradient(to_right,transparent,rgba(42,33,64,.13)_49%,rgba(42,33,64,.22)_50%,rgba(42,33,64,.07)_52%,transparent)] @min-[960px]:block"
        />
        <p className={`${LINE_LABEL} pl-[52px]`}>{VERSION.work}</p>
        <ol className="flex flex-col gap-10">
          {SENTENCES.map((s, i) => (
            <li key={s.n} aria-current={i === active ? "step" : undefined} className="mb-0! grid grid-cols-[minmax(0,1fr)] @min-[960px]:grid-cols-2">
              <div className="flex pr-3 @min-[960px]:pr-10">
                <span className={LINE_NUMBER}>{s.n}</span>
                <div className="min-w-0 flex-1">
                  <p lang="la" className={`${LINE} rounded-[8px] pl-3 font-semibold ${writing ? "" : "select-none"} ${i === active ? "bg-j-latin/45" : ""}`}>
                    <MarkedText text={s.latin} {...tools("latin", i)} />
                  </p>
                  {(s.words ?? [])
                    .filter((w) => helped.includes(w.word))
                    .map((w) => (
                      <div key={w.word} role="status" className="ml-3 mt-2.5 flex min-h-[70px] w-fit max-w-full -rotate-[0.6deg] flex-col justify-center rounded-[4px_4px_14px_4px] bg-j-postit px-3.5 py-2 text-[15px] leading-snug">
                        <p className="mb-0!">
                          <span aria-hidden="true">💡 </span>
                          <b>{w.word}</b>
                          {w.lemma ? (
                            <>
                              : sul vocabolario cerca <b>{w.lemma}</b>.
                            </>
                          ) : (
                            // TODO (Giulia): indizio da scrivere
                            ": indizio da scrivere."
                          )}
                        </p>
                        {w.remember && <p className="mb-0!">Da ricordare: {w.remember}</p>}
                      </div>
                    ))}
                </div>
              </div>

              {/* Il campo sta sopra una copia dello stesso testo, che porta i segni e lo fa crescere riga per riga */}
              <div className="grid pl-[52px] pr-3 @min-[960px]:pl-10 @min-[960px]:pr-5">
                <div
                  aria-hidden={writing}
                  className={`${LINE} col-start-1 row-start-1 min-h-[120px] whitespace-pre-wrap break-words text-transparent ${writing ? "" : "select-none"}`}
                >
                  <MarkedText text={texts[i]} {...tools("text", i)} />
                  {"\u200b"}
                </div>
                <textarea
                  ref={(el) => {
                    fields.current[i] = el;
                  }}
                  aria-label={`Traduzione della frase ${s.n}`}
                  placeholder="Scrivi qui"
                  readOnly={!writing}
                  tabIndex={writing ? undefined : -1}
                  value={texts[i]}
                  onFocus={() => setActive(i)}
                  onChange={(e) => onText(i, e.target.value)}
                  className={`${LINE} relative z-[1] col-start-1 row-start-1 block size-full resize-none overflow-hidden rounded-[8px] bg-transparent p-0 [word-spacing:inherit] placeholder:text-j-ink-muted/80 focus-visible:outline-offset-4 ${
                    writing ? "" : "pointer-events-none"
                  }`}
                />
              </div>
            </li>
          ))}
        </ol>
      </LinedSheet>

      <div className="contents md:sticky md:bottom-0 md:z-10 md:-mt-3 md:flex md:flex-wrap md:items-center md:justify-between md:gap-x-6 md:gap-y-3 md:bg-j-night/85 md:py-3 md:backdrop-blur-md">
        <div className="max-md:sticky max-md:bottom-3 max-md:z-10">
          <Palette
            tool={tool}
            onTool={pick}
            color={color}
            onColor={setColor}
            helpsLeft={helpsLeft}
            note={
              spot && spotText
                ? {
                    word: wordsOf(spotText)[spot.word] ?? "",
                    text: marks[spot.side][spot.sentence][spot.word]?.note ?? "",
                    onChange: (note) => change(spot, (m) => ({ ...m, note: note || undefined })),
                  }
                : null
            }
          />
        </div>
        <PrimaryAction onClick={finish} arrow>
          {TRANSLATE.finish}
        </PrimaryAction>
      </div>

      <BlankWarning blank={blank} open={warning} onBack={backToWrite} onGo={() => router.push(R.reread)} />
    </FlowScreen>
  );
}
