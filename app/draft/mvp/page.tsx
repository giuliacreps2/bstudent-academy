import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AiNotice, Cream, FlowHeader, FlowTitle, PrimaryAction, TertiaryAction } from "@/components/flow/Flow";
import { AnswerField, WhyCard, WrittenCard } from "@/components/flow/Correction";
import { VideoPlayer } from "@/components/flow/VideoPlayer";
import { VoiceCircle } from "@/components/flow/VoiceCircle";
import { Avatar } from "@/components/journal/Avatar";
import { Prof, PROF_BG } from "@/components/journal/Prof";
import { PopupDemo } from "./PopupDemo";

// Vetrina dei pezzi comuni delle schermate dell'MVP (feature/base-development, 27/12/2026).
// Testi presi dai mockup. Non è linkata da nessuna parte e non va indicizzata.
export const metadata: Metadata = {
  title: "MVP · pezzi comuni | BStudent",
  robots: { index: false, follow: false },
};

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-j-hairline pt-8">
      <h2 className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted">{title}</h2>
      {children}
    </section>
  );
}

export default function MvpPiecesPage() {
  return (
    <div data-theme="notte" className="j-scene min-h-screen px-4 py-8">
      <div className="mx-auto flex max-w-[560px] flex-col gap-10">
        <h1 className="text-[28px] font-extrabold">Pezzi comuni dell&apos;MVP</h1>

        <Block title="Testata a schermo intero">
          <FlowHeader lead={{ kind: "close", label: "Torna alla Home", href: "#" }} eyebrow="Versione · verifica giovedì" />
          <FlowHeader lead={{ kind: "back", label: "Indietro", href: "#" }} eyebrow="Prima di tradurre" aa />
          <FlowHeader lead={{ kind: "pause", label: "Metti in pausa", href: "#" }} step={{ label: "Frase 1 di 3", value: 20, max: 100, timer: "24:20" }} aa />
          <FlowHeader lead={{ kind: "pause", label: "Metti in pausa", href: "#" }} step={{ label: "Frase 3 di 3", value: 100, max: 100, timer: "0:00", timeUp: true }} aa />
        </Block>

        <Block title="Titolo e bottoni in fondo">
          <FlowTitle lead="Chi punta al 6 rischia il 5: meglio tra 6½ e 7.">Che voto vuoi prendere?</FlowTitle>
          <PrimaryAction href="#">Prepara la mia versione →</PrimaryAction>
          <div className="flex justify-center">
            <TertiaryAction>Mi blocco, la salto per ora</TertiaryAction>
          </div>
        </Block>

        <Block title="Pop-up comune">
          <PopupDemo />
        </Block>

        <Block title="Correzione, un errore alla volta">
          <FlowTitle size="md" lead={<AiNotice />}>
            Partiamo dal più importante
          </FlowTitle>
          <WrittenCard
            written={[{ text: "I soldati mandarono i giavellotti", mark: "error" }, " dall’alto e ruppero facilmente la falange dei nemici."]}
            correction="Lanciati i giavellotti, i soldati…"
          />
          <WhyCard why={[{ text: "Pilis missis", mark: "latin" }, " è un ablativo assoluto: prima lanciano, poi rompono la falange."]} />
          <WrittenCard written={["I soldati prendono le armi ", { text: "con un grido ascoltato", mark: "error" }, "."]}>
            <AnswerField id="riprova-demo" label="Riprova tu" defaultValue="I soldati," />
          </WrittenCard>
          <Cream className="px-[18px] pb-[18px] pt-3.5">
            <AnswerField id="frase-demo" label="Frase 1" defaultValue="Cesare, allontanati dalla vista prima il suo cavallo e poi " />
          </Cream>
        </Block>

        <Block title="Video">
          <VideoPlayer
            emoji="🔎"
            title="Come si affronta"
            subtitle="Cosa guardare e come dividere il tempo"
            elapsed="0:46"
            total="2:00"
            progress={38}
            big
            transcript={[
              { text: "Prima di tradurre leggi tutto il testo, fino in fondo." },
              { text: "Poi cerca il verbo: ti dice chi fa l’azione.", current: true },
              { text: "Dai dieci minuti a ogni frase, non di più." },
            ]}
          />
        </Block>

        <Block title="Cerchio «Pensaci» e «Dillo a voce»">
          <VoiceCircle mode="think" />
          <VoiceCircle mode="speak" />
        </Block>

        <Block title="Avatar e prof">
          <div className="flex flex-wrap items-center gap-4">
            <Avatar size={62} />
            <Avatar size={40} border={false} />
            <Prof size={96} label="La prof" />
            <Prof size={96} who="prof-m" label="Il prof" />
            <Prof size={96} mood="worried" bg={PROF_BG.worried} label="La prof, preoccupata" />
            <Prof size={96} mood="angry" bg={PROF_BG.angry} label="La prof, arrabbiata" />
          </div>
        </Block>
      </div>
    </div>
  );
}
