"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { PrimaryAction } from "@/components/flow/Flow";
import { LINE, LINE_LABEL, LINE_NUMBER, LinedSheet } from "@/components/flow/LinedSheet";
import { Button } from "@/components/journal/Button";
import { BlankWarning } from "@/components/version/BlankWarning";
import { MarkedText, bare, wordsOf, type Highlight, type WordMark } from "@/components/version/MarkedText";
import { ToolOptions, Toolbar, type Tool } from "@/components/version/Palette";
import { PausedSheet } from "@/components/version/PausedSheet";
import { TimeBar } from "@/components/version/TimeBar";
import { TipStories } from "@/components/version/TipStories";
import { SIDE, VersionBar, WITH_SIDE } from "@/components/version/VersionBar";
import { useVersionTime, useVersionWork, type Side } from "@/components/version/VersionWork";
import { FLOW_ROUTES as R, SENTENCES, TIPS, TRANSLATE, VERSION, type TipVideo } from "@/lib/mvp/versionFlow";

/* =====================================================================
   Versione 3 · Traduce (Giulia, 29/12/2026): un foglio bianco a righe, come un quaderno.
   - Da computer a sinistra il latino e a destra la traduzione, frase accanto a frase; sul telefono si scrive sotto ogni frase.
   - In alto Esci, Pausa e il titolo; a destra «Aa». Il tempo (TimeBar) è al centro della barra, sul telefono sotto.
   - Consigli (TipStories): tondi come le storie, aprono un video in verticale. Da computer stanno a sinistra con gli strumenti;
     sul telefono prima della versione, e scorrono via con la pagina. Gli strumenti sul telefono restano in basso.
   - Strumenti (Palette): matita, evidenziatore e gomma lavorano sul latino e sulla traduzione; la lampadina solo sul latino.
     L'aiuto si apre vicino agli strumenti e si chiude; la parola tiene una 💡 e toccandola si rilegge, senza consumarne altri.
   - Finito il tempo la barra è rossa, ma si può continuare. In pausa, mentre guarda un consiglio e mentre decide se uscire il tempo è fermo.
   - In pausa l'avviso sta sopra il foglio, senza finestra; ✕ invece chiede conferma prima di uscire
   - «Ho finito»: da computer sotto il foglio, sul telefono in alto accanto al tempo. Sempre in vista, anche con la tastiera aperta
   - «Ho finito» con delle righe vuote apre l'avviso (BlankWarning).
   - Testo, segni, aiuti e tempo stanno in VersionWork: da Rilegge si torna qui e si ritrovano, coi minuti di Rilegge che continuano.
   TODO (backend): salvarli; oggi uscendo dal flusso si perdono.
   ===================================================================== */

/** Dove sta un segno: la frase e se è il latino o la traduzione */
type Spot = { side: Side; sentence: number; word: number };

export function TranslateScreen({ initialSeconds }: { initialSeconds: number }) {
  const router = useRouter();
  const { texts, editText, marks, setMarks, helped, setHelped, rereading, startReread } = useVersionWork();
  const [active, setActive] = useState(0);
  const [tool, setTool] = useState<Tool>("write");
  const [color, setColor] = useState<Highlight>("yellow");
  const [spot, setSpot] = useState<Spot | null>(null);
  const [warning, setWarning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [tip, setTip] = useState<TipVideo | null>(null);
  /** La parola con l'aiuto aperto */
  const [hint, setHint] = useState<string | null>(null);
  const stopped = paused || leaving || tip !== null;
  const fields = useRef<(HTMLTextAreaElement | null)[]>([]);

  const { seconds, total } = useVersionTime(stopped, initialSeconds);

  const writing = tool === "write";
  const helpsLeft = TRANSLATE.helps - helped.length;
  const blank = SENTENCES.filter((_, i) => !texts[i].trim());

  function pick(next: Tool) {
    setTool(next);
    setSpot(null);
    setHint(null);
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
    if (tool === "help" || writing) {
      // Già usato: si rilegge senza consumarne un altro
      setHelped((h) => (h.includes(bare(word)) ? h : [...h, bare(word)]));
      setHint(bare(word));
    }
  }
  function finish() {
    // TODO (backend): alla consegna il backend ripete il controllo e risponde con le frasi vuote
    // Tornando da Rilegge l'avviso l'ha già visto
    if (blank.length > 0 && !rereading) setWarning(true);
    else toReread();
  }
  function toReread() {
    startReread();
    router.push(R.reread);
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
    const again = (w: string) => side === "latin" && helped.includes(bare(w)) && hints.some((h) => h.word === bare(w));
    const at = (word: number) => ({ side, sentence, word });
    return {
      marks: marks[side][sentence],
      selected: spot?.side === side && spot.sentence === sentence ? spot.word : undefined,
      canTap: writing ? again : tool === "help" ? (w: string) => lit(w) || again(w) : () => true,
      isLit: lit,
      isHelped: again,
      onTap: (i: number, word: string) => onTap(at(i), word),
      onDrag: tool === "marker" ? (i: number) => change(at(i), (m) => ({ ...m, color })) : undefined,
    };
  }

  const spotText = spot && (spot.side === "latin" ? SENTENCES[spot.sentence].latin : texts[spot.sentence]);

  const options = {
    tool,
    color,
    onColor: setColor,
    helpsLeft,
    hint: SENTENCES.flatMap((s) => s.words ?? []).find((w) => w.word === hint) ?? null,
    // Chiuso l'aiuto si torna a scrivere
    onCloseHint: () => pick("write"),
    note:
      spot && spotText
        ? {
            word: wordsOf(spotText)[spot.word] ?? "",
            text: marks[spot.side][spot.sentence][spot.word]?.note ?? "",
            onChange: (note: string) => change(spot, (m) => ({ ...m, note: note || undefined })),
          }
        : null,
  };
  const time = <TimeBar seconds={seconds} total={total} />;

  return (
    // Il padding lascia il posto alla barra in alto
    <div className={`pt-[110px] md:pt-[92px] lg:pt-[64px] ${WITH_SIDE}`}>
      <VersionBar
        leaving={leaving}
        onLeaving={setLeaving}
        pause={{ paused, onToggle: () => setPaused(!paused) }}
        search={<div className="hidden w-full lg:block">{time}</div>}
        below={
          <div className="flex items-center gap-4 pb-1.5 lg:hidden">
            <div className="min-w-0 flex-1">{time}</div>
            <Button onClick={finish} className="shrink-0 md:hidden">
              {TRANSLATE.finish}
            </Button>
          </div>
        }
      />

      <aside aria-label="Consigli e strumenti" className="max-md:mb-5">
        <div className={SIDE}>
          <TipStories tips={TIPS} open={tip} onOpen={setTip} />
          <div inert={paused} className={`max-md:hidden ${paused ? "opacity-35" : ""}`}>
            <Toolbar vertical tool={tool} onTool={pick} helpsLeft={helpsLeft} />
          </div>
        </div>
      </aside>

      <div className="@container flex min-w-0 flex-col gap-4">
        <PausedSheet paused={paused} onResume={() => setPaused(false)}>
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
                      <p
                        lang="la"
                        className={`${LINE} rounded-[8px] pl-3 font-semibold ${writing ? "" : "select-none"} ${i === active ? "bg-j-latin/45" : ""}`}
                      >
                        <MarkedText text={s.latin} {...tools("latin", i)} />
                      </p>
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
                      onChange={(e) => editText(i, e.target.value)}
                      className={`${LINE} relative z-[1] col-start-1 scroll-mb-[160px] scroll-mt-[145px] row-start-1 block size-full resize-none overflow-hidden rounded-[8px] bg-transparent p-0 [word-spacing:inherit] placeholder:text-j-ink-muted/80 focus-visible:outline-offset-4 ${
                        writing ? "" : "pointer-events-none"
                      }`}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </LinedSheet>
        </PausedSheet>

        {/* Da computer in basso, sempre in vista: a sinistra le opzioni dello strumento, a destra «Ho finito» */}
        <div className="sticky bottom-0 z-10 hidden min-h-[72px] items-center justify-between gap-6 bg-j-night/85 py-3 backdrop-blur-md md:flex">
          {!paused && <ToolOptions {...options} className="min-w-0 max-w-[480px] flex-1" />}
          <div className="ml-auto shrink-0">
            <PrimaryAction onClick={finish} arrow>
              {TRANSLATE.finish}
            </PrimaryAction>
          </div>
        </div>
        {/* Sul telefono gli strumenti restano in basso */}
        <div className="sticky bottom-3 z-10 md:hidden">
          {!paused && <ToolOptions {...options} className="absolute inset-x-0 bottom-full mb-2" />}
          <div inert={paused} className={paused ? "[&_button]:opacity-35" : ""}>
            <Toolbar tool={tool} onTool={pick} helpsLeft={helpsLeft} />
          </div>
        </div>
      </div>

      <BlankWarning blank={blank} open={warning} onBack={backToWrite} onGo={toReread} />
    </div>
  );
}
