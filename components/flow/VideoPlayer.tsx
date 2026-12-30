"use client";

import { Captions, CaptionsOff, Maximize, Minimize, Pause, Play, RotateCcw, RotateCw, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

/* =====================================================================
   Video delle spiegazioni, alla maniera di YouTube (Giulia, 29/12/2026): riquadro 16:9, comandi sopra il video che
   spariscono mentre va, volume, velocità, sottotitoli, schermo intero. La copertina è l'anteprima, prima del play.
   - Mouse: un clic ferma e riparte, due clic aprono lo schermo intero.
   - Dito: un tocco mostra i comandi (al centro), due tocchi a destra o a sinistra saltano di 10 secondi.
   - Tastiera: spazio o K, J e L (10 secondi), frecce (5 secondi e volume), M, C, F, numeri da 0 a 9.
   Il video vero non c'è ancora: il tempo scorre per finta e al posto del filmato c'è `scene`; il volume non fa niente.
   TODO: <video> al posto di `scene`, con gli stessi comandi. La qualità dipende dai file del backend.
   ===================================================================== */

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, "0")}`;
const CONTROL = "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/20";
const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];
/** Solo quando il riquadro è largo: sul telefono play e salti stanno al centro, il volume è quello del telefono */
const WIDE = "hidden @min-[600px]/video:flex";

export type Playback = ReturnType<typeof usePlayback>;

/** Lo stato del video, a parte: serve anche alla trascrizione */
export function usePlayback(seconds: number, /** Parte da solo */ autoplay = false) {
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(autoplay);
  const [wantsPlay, setWantsPlay] = useState(autoplay);
  const [rate, setRate] = useState(1);
  const playing = wantsPlay && time < seconds;

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setTime((t) => Math.min(seconds, t + 0.25 * rate)), 250);
    return () => clearInterval(timer);
  }, [playing, seconds, rate]);

  return {
    seconds,
    time,
    started,
    playing,
    rate,
    setRate,
    seek(to: number) {
      setStarted(true);
      setTime(Math.max(0, Math.min(seconds, to)));
    },
    play(on: boolean) {
      setStarted(true);
      // Finito, il play ricomincia da capo
      if (on && time >= seconds) setTime(0);
      setWantsPlay(on);
    },
  };
}

export function VideoPlayer({
  title,
  playback: p,
  caption,
  cover,
  scene,
}: {
  title: string;
  playback: Playback;
  /** La frase di adesso, per i sottotitoli; senza, il tasto non c'è */
  caption?: string;
  /** Anteprima prima del play */
  cover: ReactNode;
  /** Il filmato */
  scene: ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touch = useRef(false);
  const lastTap = useRef(0);
  const [awake, setAwake] = useState(true);
  const [volume, setVolume] = useState(100);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [full, setFull] = useState(false);
  const shown = !p.playing || awake;
  const silent = muted || volume === 0;

  /** I comandi si vedono, poi spariscono dopo 3 secondi se il video va */
  function wake() {
    setAwake(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setAwake(false), 3000);
  }
  function toggle() {
    p.play(!p.playing);
    wake();
  }
  function jump(by: number) {
    p.seek(p.time + by);
    wake();
  }
  function louder(by: number) {
    setMuted(false);
    setVolume((v) => Math.max(0, Math.min(100, v + by)));
    wake();
  }
  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else frame.current?.requestFullscreen?.();
  }
  function onSurface(e: MouseEvent<HTMLElement>) {
    if (!touch.current) return toggle();
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const twice = e.timeStamp - lastTap.current < 300;
    lastTap.current = e.timeStamp;
    if (twice && (x < 0.35 || x > 0.65)) jump(x < 0.5 ? -10 : 10);
    else if (shown && p.playing) setAwake(false);
    else wake();
  }

  useEffect(() => () => clearTimeout(hideTimer.current), []);
  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === frame.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // Le scorciatoie valgono col focus sul video o su niente, così non disturbano il resto della pagina
  useEffect(() => {
    const keys: Record<string, () => void> = {
      " ": toggle,
      k: toggle,
      j: () => jump(-10),
      l: () => jump(10),
      ArrowLeft: () => jump(-5),
      ArrowRight: () => jump(5),
      ArrowUp: () => louder(5),
      ArrowDown: () => louder(-5),
      m: () => setMuted(!muted),
      c: () => setCaptions(!captions),
      f: fullscreen,
    };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
      if (target !== document.body && !frame.current?.contains(target)) return;
      if (target.closest("select, input[data-volume]") || (e.key === " " && target.closest("button"))) return;
      const act = /^[0-9]$/.test(e.key) ? () => p.seek((p.seconds * Number(e.key)) / 10) : keys[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!act) return;
      e.preventDefault();
      act();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  const playIcon = (size: number) =>
    p.playing ? <Pause aria-hidden="true" size={size} fill="currentColor" /> : <Play aria-hidden="true" size={size} fill="currentColor" />;
  const playLabel = p.playing ? "Pausa" : "Riproduci";
  const round = "pointer-events-auto flex cursor-pointer items-center justify-center rounded-full bg-j-night/75";

  return (
    <div
      ref={frame}
      role="group"
      aria-label={`Video: ${title}`}
      onPointerDown={(e) => {
        touch.current = e.pointerType === "touch";
      }}
      onPointerMove={(e) => {
        if (e.pointerType !== "touch") wake();
      }}
      onFocus={wake}
      // La spaziatura larga di «Aa» farebbe uscire i comandi dal riquadro
      className={`@container/video relative flex aspect-video w-full items-center overflow-hidden bg-black tracking-normal text-white [word-spacing:0] ${full ? "" : "rounded-j-sheet"}`}
    >
      {/* A schermo intero il filmato resta 16:9 */}
      <div className="relative aspect-video w-full overflow-hidden">{p.started ? scene : cover}</div>

      {!p.started ? (
        <button type="button" aria-label={`Guarda il video: ${title}`} onClick={toggle} className="group absolute inset-0 flex cursor-pointer items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-j-night/85 transition-transform group-hover:scale-105 motion-reduce:transition-none md:size-20">
            <Play aria-hidden="true" size={30} fill="currentColor" className="ml-1" />
          </span>
        </button>
      ) : (
        <>
          {/* Da tastiera ci sono i tasti */}
          <div
            aria-hidden="true"
            onClick={onSurface}
            onDoubleClick={() => {
              if (!touch.current) fullscreen();
            }}
            className={`absolute inset-0 ${shown ? "cursor-pointer" : "cursor-none"}`}
          />

          {captions && caption && (
            <p
              className={`pointer-events-none absolute inset-x-4 text-center transition-[bottom] motion-reduce:transition-none ${shown ? "bottom-[76px]" : "bottom-4"}`}
            >
              <span className="bg-black/80 px-2 py-0.5 text-[15px] font-semibold leading-relaxed [box-decoration-break:clone] @min-[600px]/video:text-[20px]">
                {caption}
              </span>
            </p>
          )}

          <div
            className={`absolute inset-0 transition-opacity motion-reduce:transition-none ${
              shown ? "pointer-events-none opacity-100" : "pointer-events-none opacity-0 focus-within:opacity-100 [&_*]:!pointer-events-none"
            }`}
          >
            <div className="absolute inset-x-0 top-[calc(50%-68px)] flex items-center justify-center gap-6 @min-[600px]/video:hidden">
              <button type="button" aria-label="Indietro di 10 secondi" onClick={() => jump(-10)} className={`${round} size-11`}>
                <RotateCcw aria-hidden="true" size={20} />
              </button>
              <button type="button" aria-label={playLabel} onClick={toggle} className={`${round} size-14`}>
                {playIcon(26)}
              </button>
              <button type="button" aria-label="Avanti di 10 secondi" onClick={() => jump(10)} className={`${round} size-11`}>
                <RotateCw aria-hidden="true" size={20} />
              </button>
            </div>

            <div className="pointer-events-auto absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(0,0,0,0.85)_55%)] px-3 pb-1 pt-6 md:px-5 md:pb-2">
              <input
                type="range"
                aria-label="Punto del video"
                aria-valuetext={`${clock(p.time)} di ${clock(p.seconds)}`}
                min={0}
                max={p.seconds}
                value={Math.floor(p.time)}
                onChange={(e) => p.seek(Number(e.target.value))}
                className="block h-4 w-full cursor-pointer accent-white"
              />
              <div className="flex items-center gap-1">
                <button type="button" aria-label={playLabel} onClick={toggle} className={`${CONTROL} ${WIDE}`}>
                  {playIcon(22)}
                </button>
                <button type="button" aria-label="Indietro di 10 secondi" onClick={() => jump(-10)} className={`${CONTROL} ${WIDE}`}>
                  <RotateCcw aria-hidden="true" size={20} />
                </button>
                <button type="button" aria-label="Avanti di 10 secondi" onClick={() => jump(10)} className={`${CONTROL} ${WIDE}`}>
                  <RotateCw aria-hidden="true" size={20} />
                </button>
                <button type="button" aria-label={silent ? "Riattiva l’audio" : "Togli l’audio"} onClick={() => setMuted(!muted)} className={`${CONTROL} ${WIDE}`}>
                  {silent ? <VolumeX aria-hidden="true" size={22} /> : <Volume2 aria-hidden="true" size={22} />}
                </button>
                <input
                  type="range"
                  data-volume
                  aria-label="Volume"
                  min={0}
                  max={100}
                  step={5}
                  value={silent ? 0 : volume}
                  onChange={(e) => {
                    setVolume(Number(e.target.value));
                    setMuted(false);
                  }}
                  className={`${WIDE} mr-2 h-4 w-20 cursor-pointer accent-white`}
                />
                <span className="whitespace-nowrap px-1 text-[15px] font-bold tabular-nums">
                  {clock(p.time)} / {clock(p.seconds)}
                </span>
                <span className="ml-auto flex items-center">
                  {caption !== undefined && (
                    <button type="button" aria-label="Sottotitoli" aria-pressed={captions} onClick={() => setCaptions(!captions)} className={CONTROL}>
                      {captions ? <Captions aria-hidden="true" size={24} /> : <CaptionsOff aria-hidden="true" size={24} className="opacity-70" />}
                    </button>
                  )}
                  <select
                    aria-label="Velocità"
                    value={p.rate}
                    onChange={(e) => p.setRate(Number(e.target.value))}
                    className="h-11 cursor-pointer appearance-none rounded-full bg-transparent px-2 text-center text-[15px] font-bold hover:bg-white/20 [&>option]:bg-j-night"
                  >
                    {RATES.map((r) => (
                      <option key={r} value={r}>
                        {String(r).replace(".", ",")}x
                      </option>
                    ))}
                  </select>
                  <button type="button" aria-label={full ? "Esci dallo schermo intero" : "Schermo intero"} onClick={fullscreen} className={CONTROL}>
                    {full ? <Minimize aria-hidden="true" size={20} /> : <Maximize aria-hidden="true" size={20} />}
                  </button>
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
