import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Button } from "@/components/journal/Button";
import { Emoji } from "@/components/journal/Emoji";
import { Highlight } from "@/components/journal/Highlight";
import { Note } from "@/components/journal/Note";
import { PaperCard } from "@/components/journal/PaperCard";
import { PostIt } from "@/components/journal/PostIt";
import { ProgressBar } from "@/components/journal/ProgressBar";
import { Sheet } from "@/components/journal/Sheet";
import { Tab } from "@/components/journal/Tab";
import { TopicCard } from "@/components/journal/TopicCard";
import { TopicCover } from "@/components/journal/TopicCover";
import { VideoCard } from "@/components/journal/VideoCard";
import { Washi } from "@/components/journal/Washi";
import { ConfettiDemo } from "./ConfettiDemo";

// Vetrina del kit «Journal»: tutti i componenti con i loro stati, sulla notte e sulla carta.
// Non è linkata da nessuna parte e non va indicizzata. Testi di esempio, non dati.
export const metadata: Metadata = {
  title: "Kit Journal · vetrina | BStudent",
  robots: { index: false, follow: false },
};

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4 border-t border-j-hairline pt-8">
      <h2 id={id} className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[120px_minmax(0,1fr)] sm:items-center">
      <p className="text-[14px] font-bold">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

export default function KitPage() {
  return (
    <div data-theme="notte" className="j-scene min-h-screen px-4 pb-24 pt-10 md:px-10">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10">
        <header className="flex flex-col gap-2">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted">Vetrina · non linkata</p>
          <h1 className="text-[34px] font-extrabold leading-tight">Kit Journal</h1>
          <p className="max-w-[60ch] text-[16px] text-j-on-night-muted">
            I componenti di components/journal con i loro stati. Hover e premuto si vedono passando sopra e premendo; il focus
            con il tasto Tab.
          </p>
        </header>

        <Block id="bottoni-notte" title="Bottoni sul fondo notte">
          <Row label="Primario">
            <Button>Inizia a tradurre</Button>
            <Button size="lg">Inizia la sessione 2 →</Button>
            <Button disabled>Disattivo</Button>
          </Row>
          <Row label="Secondario">
            <Button variant="secondary">Ripassa</Button>
            <Button variant="secondary" disabled>
              Disattivo
            </Button>
          </Row>
          <Row label="Terziario">
            <Button variant="tertiary">Più tardi</Button>
            <Button variant="tertiary" disabled>
              Disattivo
            </Button>
          </Row>
          <Row label="Come link">
            <Button href="/draft/kit">Link primario</Button>
            <Button href="/draft/kit" variant="secondary">
              Link secondario
            </Button>
            <Button href="/draft/kit" disabled>
              Link disattivo
            </Button>
          </Row>
        </Block>

        <Block id="bottoni-carta" title="Bottoni sulla carta">
          <Sheet variant="photocopy" className="flex flex-col gap-4">
            <Row label="Primario">
              <Button surface="paper">Riprendi →</Button>
              <Button surface="paper" disabled>
                Disattivo
              </Button>
            </Row>
            <Row label="Terziario">
              <Button surface="paper" variant="tertiary">
                Rivedi la regola
              </Button>
              <Button surface="paper" variant="tertiary" disabled>
                Disattivo
              </Button>
            </Row>
            <Row label="Secondario">
              <p className="text-[14px] text-j-ink-muted">Da decidere: per ora come il terziario.</p>
            </Row>
          </Sheet>
        </Block>

        <Block id="note" title="Note tono su tono">
          <div className="grid gap-4 md:grid-cols-2">
            <Note label="La tua nota" labelId="kit-nota" action={<Button variant="tertiary">Modifica</Button>}>
              <p className="text-[17px] leading-snug">Chiedere alla prof se nella verifica c&apos;è anche il gerundivo.</p>
            </Note>
            <Note>
              <p className="text-[17px] font-bold">
                <Emoji symbol="📅" label="calendario" decorative /> Mercoledì · Interrogazione
              </p>
              <p className="text-[15px] text-j-on-night-muted">Senza etichetta, tono pieno disponibile con solid.</p>
            </Note>
          </div>
        </Block>

        <Block id="postit" title="Post-it · solo cose importanti">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <PostIt label="📌 Giovedì · tra 2 giorni">
              <p className="text-[24px] font-extrabold leading-tight">Verifica di latino</p>
              <p className="mt-1 text-[16px]">Ablativo assoluto e participio</p>
              <div className="mt-4">
                <Button surface="paper">Inizia il ripasso</Button>
              </div>
            </PostIt>
            <div className="grid grid-cols-2 gap-4">
              <PostIt size="sm" washi={false} label="🔁 Ripasso">
                <p className="text-[16px] font-bold">3 regole da rivedere</p>
              </PostIt>
              <PostIt size="sm" washi={false} label="📓 Capitolo">
                <p className="text-[16px] font-bold">Cap. 4 · Participio</p>
              </PostIt>
            </div>
          </div>
        </Block>

        <Block id="fogli" title="Fogli · lined, photocopy, protocol">
          <div className="grid gap-6 lg:grid-cols-3">
            <Sheet variant="lined">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-latin-ink">Quaderno</p>
              <p className="mt-1 text-[16px] leading-7">
                Il <Highlight yellow>participio congiunto</Highlight> concorda con un nome della frase.
              </p>
            </Sheet>
            <Sheet variant="photocopy">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">Fotocopia</p>
              <p className="mt-1 text-[16px] leading-7" lang="la">
                <span className="font-bold">1</span> Galli, cum Romanos appropinquare viderunt,
              </p>
            </Sheet>
            <Sheet variant="protocol">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">Foglio protocollo</p>
              <p className="mt-1 text-[16px] leading-9">I Galli, quando videro che i Romani</p>
              <p className="text-[16px] leading-9 text-j-help">✏️ «cum» + indicativo: qui vuol dire «quando».</p>
              <p className="text-[16px] leading-9 text-j-correction">li inseguirono ✓ manca «eos»</p>
            </Sheet>
          </div>
        </Block>

        <Block id="evidenziatore" title="Evidenziatore">
          <Sheet variant="lined">
            <p className="text-[16px] leading-7">
              <Highlight subject="Latino">castris relictis</Highlight> → latino, azzurrino
            </p>
            <p className="text-[16px] leading-7">
              <Highlight subject="Greco">λύσας</Highlight> → greco, menta
            </p>
            <p className="text-[16px] leading-7">
              <Highlight subject="Italiano">il complemento oggetto</Highlight> → italiano, rosa
            </p>
            <p className="text-[16px] leading-7">
              <Highlight>senza materia</Highlight> → giallo, il default
            </p>
          </Sheet>
        </Block>

        <Block id="card" title="Card di quaderno · trame e etichetta">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <PaperCard href="/draft/kit" title="Terza declinazione" tab="Studia" tone="studia" texture="lines" emoji="📚">
              Righe
            </PaperCard>
            <PaperCard href="/draft/kit" title="6 esercizi" tab="Palestra" tone="palestra" texture="grid" emoji="🏋️">
              Quadretti
            </PaperCard>
            <PaperCard href="/draft/kit" title="Aoristo" tab="Studia" tone="studia" texture="dots" emoji="📚">
              Puntini
            </PaperCard>
            <PaperCard
              href="/draft/kit"
              title="Versione breve"
              tab="Palestra"
              tone="palestra"
              texture="plain"
              emoji="🏋️"
              footer={<ProgressBar variant="subject" subject="Latino" surface="paper" value={2} max={4} label="Esercizi fatti" showCount />}
            >
              Liscia, con barra
            </PaperCard>
          </div>
          <div className="relative h-10">
            <Tab label="Etichetta" tone="lavender" className="!left-0" />
          </div>
        </Block>

        <Block id="barre" title="Barre di avanzamento">
          <div className="grid gap-6 md:grid-cols-2">
            <Note label="Skill · bianco caldo">
              <div className="flex flex-col gap-3">
                <ProgressBar label="Traduzione" value={70} max={100} size="sm" />
                <ProgressBar label="Lessico" value={45} max={100} size="sm" />
                <ProgressBar label="Analisi" value={100} max={100} size="sm" />
              </div>
            </Note>
            <Sheet variant="photocopy" className="flex flex-col gap-3">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-ink-muted">Materia · con contorno</p>
              <ProgressBar variant="subject" subject="Latino" surface="paper" label="Latino" value={1} max={4} showCount />
              <ProgressBar variant="subject" subject="Greco" surface="paper" label="Greco" value={3} max={4} showCount />
              <ProgressBar variant="subject" subject="Italiano" surface="paper" label="Italiano" value={4} max={4} showCount />
            </Sheet>
          </div>
        </Block>

        <Block id="argomenti" title="Carte degli argomenti e copertina">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <TopicCard href="/draft/kit" title="Terza declinazione" subject="Latino" meta="5 tappe" />
            <TopicCard href="/draft/kit" title="Infinito" subject="Latino" meta="4 tappe" />
            <TopicCard href="/draft/kit" title="Aoristo" subject="Greco" meta="4 tappe" />
            <TopicCard href="/draft/kit" title="Analisi del periodo" subject="Italiano" meta="3 tappe" />
          </div>
          <div className="max-w-md">
            <Sheet variant="lined">
              <TopicCover title="La terza declinazione" size="lg" />
            </Sheet>
          </div>
        </Block>

        <Block id="video" title="Card dei video">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <VideoCard href="/draft/kit" title="Ablativo assoluto" meta="Latino · 6 min" imageUrl="/journal/t1.jpg" />
            <VideoCard href="/draft/kit" title="Participio perfetto" meta="Latino · 5 min" imageUrl="/journal/t2.jpg" />
            <VideoCard href="/draft/kit" title="Il verbo sum" meta="Latino · 4 min" imageUrl="/journal/t3.jpg" />
          </div>
        </Block>

        <Block id="washi-emoji" title="Washi, emoji e festa">
          <div className="relative h-14 w-48">
            <Washi className="left-4 top-3 -rotate-3" />
          </div>
          <ul className="flex flex-wrap gap-3">
            {[
              ["🏠", "Home"],
              ["🏋️", "Palestra"],
              ["📚", "Studia"],
              ["📓", "Quaderno"],
              ["🙂", "Io"],
              ["✅", "fatto"],
              ["📌", "importante"],
              ["🎬", "lezione"],
            ].map(([symbol, label]) => (
              <li key={label} className="flex min-w-20 flex-col items-center gap-1 rounded-j-note bg-j-note px-3 py-2 text-[13px]">
                <Emoji symbol={symbol} label={label} decorative className="text-[24px]" />
                {label}
              </li>
            ))}
          </ul>
          <ConfettiDemo />
        </Block>
      </div>
    </div>
  );
}
