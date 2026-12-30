"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { moveMarks, type Marks } from "@/components/version/MarkedText";
import { FLOW_ROUTES as R, REREAD, SENTENCES, TRANSLATE } from "@/lib/mvp/versionFlow";

/* =====================================================================
   Il lavoro dello studente, in comune fra Traduce e Rilegge: testo, segni, aiuti usati e tempo.
   Così da Rilegge si torna al foglio e si ritrova tutto, e in Rilegge c'è la traduzione appena scritta.
   I tempi sono due: quello di Traduce e i 5 minuti di Rilegge, che continuano anche tornando al foglio.
   Sta nel layout del flusso: uscendo dal flusso o ricaricando si perde. TODO (backend): salvarlo.
   ===================================================================== */

export type Side = "latin" | "text";

interface Work {
  texts: string[];
  editText: (sentence: number, value: string) => void;
  marks: Record<Side, Marks[]>;
  setMarks: Dispatch<SetStateAction<Record<Side, Marks[]>>>;
  /** Le parole su cui ha usato un aiuto */
  helped: string[];
  setHelped: Dispatch<SetStateAction<string[]>>;
  /** Ha finito di tradurre: vale il tempo di Rilegge, anche se torna al foglio */
  rereading: boolean;
  startReread: () => void;
  /** I secondi che restano; null finché Traduce non parte */
  seconds: number | null;
  setSeconds: Dispatch<SetStateAction<number | null>>;
}

const WorkContext = createContext<Work | null>(null);

export function VersionWork({ children }: { children: ReactNode }) {
  // Aprendo direttamente Rilegge c'è una traduzione di esempio
  const direct = usePathname() === R.reread;
  const [texts, setTexts] = useState(() => SENTENCES.map((s) => (direct ? s.final : s.draft)));
  const [marks, setMarks] = useState<Record<Side, Marks[]>>(() => ({ latin: SENTENCES.map(() => ({})), text: SENTENCES.map(() => ({})) }));
  const [helped, setHelped] = useState<string[]>([]);
  const [rereading, setRereading] = useState(direct);
  const [seconds, setSeconds] = useState<number | null>(direct ? REREAD.totalSeconds : null);

  function editText(sentence: number, value: string) {
    setMarks((all) => ({ ...all, text: all.text.map((m, i) => (i === sentence ? moveMarks(m, texts[sentence], value) : m)) }));
    setTexts((all) => all.map((t, i) => (i === sentence ? value : t)));
  }
  function startReread() {
    if (rereading) return;
    setRereading(true);
    setSeconds(REREAD.totalSeconds);
  }

  return <WorkContext value={{ texts, editText, marks, setMarks, helped, setHelped, rereading, startReread, seconds, setSeconds }}>{children}</WorkContext>;
}

export function useVersionWork(): Work {
  const work = useContext(WorkContext);
  if (!work) throw new Error("useVersionWork va usato dentro VersionWork");
  return work;
}

/** Il tempo che scorre, tranne quando è fermo. initial: i secondi da cui parte Traduce */
export function useVersionTime(stopped: boolean, initial: number = TRANSLATE.totalSeconds) {
  const { seconds, setSeconds, rereading } = useVersionWork();
  useEffect(() => {
    if (stopped) return;
    const timer = setInterval(() => setSeconds((s) => (s ?? initial) - 1), 1000);
    return () => clearInterval(timer);
  }, [stopped, initial, setSeconds]);
  return { seconds: seconds ?? initial, total: rereading ? REREAD.totalSeconds : TRANSLATE.totalSeconds };
}
