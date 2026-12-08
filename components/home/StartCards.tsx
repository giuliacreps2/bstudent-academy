import Link from "next/link";
import { ArrowRightIcon, ArrowPathIcon, BookOpenIcon } from "@heroicons/react/24/outline";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { IconTile } from "@/components/bs/IconTile";
import { HOME_LINKS } from "@/lib/home-links";

const LAST_TOPIC_QUESTION = "Qual è l'ultimo argomento che avete fatto in classe?";

/**
 * Campo «ultimo argomento» con «Avanti»: porta a «Che cosa ha ripetuto di più la prof?» (Torna02)
 * con l'argomento scritto in ?argomento=. Form GET: funziona senza JavaScript.
 * inline: campo e bottone sulla stessa riga (Home02); altrimenti uno sotto l'altro (Home01).
 */
export function LastTopicForm({ inline, help, labelId }: { inline: boolean; help: string; labelId: string }) {
  return (
    <form action={HOME_LINKS.lastTopic} className="flex flex-col gap-3">
      <div className={inline ? "flex flex-col gap-3 sm:flex-row" : "flex flex-col gap-3"}>
        <input
          name="argomento"
          type="text"
          aria-labelledby={labelId}
          aria-describedby={`${labelId}-aiuto`}
          placeholder="Es. participio perfetto"
          className={`h-12 min-w-0 shrink-0 rounded-control border-2 border-control bg-paper px-4 text-base text-ink placeholder:text-ink-muted ${inline ? "sm:flex-1" : ""}`}
        />
        {inline && (
          <button type="submit" className="bs-btn-secondary shrink-0 self-start sm:h-12">
            Avanti
          </button>
        )}
      </div>
      <p id={`${labelId}-aiuto`} className="text-sm text-ink-muted">
        {help}
      </p>
      {!inline && (
        <button type="submit" className="bs-btn-secondary self-start">
          Avanti
        </button>
      )}
    </form>
  );
}

/** Una delle due porte: etichetta, domanda, contenuto */
function DoorCard({
  icon,
  label,
  titleId,
  title,
  children,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  titleId: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article aria-labelledby={titleId} className="bs-paper flex flex-col gap-4 rounded-paper-lg">
      <div className="flex items-start gap-4">
        <IconTile icon={icon} size="sm" />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent">{label}</p>
          <h3 id={titleId} className="font-display text-[20px] font-extrabold leading-[26px]">
            {title}
          </h3>
        </div>
      </div>
      {children}
    </article>
  );
}

// Primo accesso, «Da dove partiamo?»: le due domande con cui si apre la prima ripetizione.
// Due card uguali e affiancate: Ripasso (c'è un compito) e Studia (l'ultimo argomento fatto in classe).
export function StartCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <DoorCard icon={ArrowPathIcon} label="Ripasso" titleId="porta-ripasso" title="Hai un compito in classe o un'interrogazione?">
        <p className="text-base text-ink-muted">Scegliamo il giorno e gli argomenti: ti organizziamo i giorni prima.</p>
        <Link href={HOME_LINKS.setupStudy} className="bs-btn-primary mt-auto self-start">
          Imposta il tuo studio
          <ArrowRightIcon aria-hidden="true" className="size-5" strokeWidth={2.5} />
        </Link>
      </DoorCard>
      <DoorCard icon={BookOpenIcon} label="Studia" titleId="porta-studia" title={LAST_TOPIC_QUESTION}>
        <LastTopicForm
          inline={false}
          labelId="porta-studia"
          help="Non te lo ricordi? Registro, un amico o l'ultima pagina di esercizi."
        />
      </DoorCard>
    </div>
  );
}

// Chi torna: la stessa domanda, in una card larga con campo e bottone sulla stessa riga.
export function LastTopicCard() {
  return (
    <section aria-labelledby="ultimo-argomento" className="bs-paper flex flex-col gap-3">
      <h2 id="ultimo-argomento" className="font-display text-[17px] font-extrabold">
        {LAST_TOPIC_QUESTION}
      </h2>
      <LastTopicForm
        inline
        labelId="ultimo-argomento"
        help="Non te lo ricordi? Guarda il registro, chiedi a un amico o cerca l'ultima pagina di esercizi."
      />
    </section>
  );
}
