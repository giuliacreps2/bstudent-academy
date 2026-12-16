import type { HeroData } from "@/types/exercises";

/**
 * Testata della Palestra (kit Journal): titolo sul fondo notte e la citazione come nota tono su tono
 * (mai in corsivo). La foto di sfondo con la sfumatura non c'è più: il kit non usa gradienti.
 * imageUrl resta nei dati per ora.
 */
export function ExercisesHero({ quote, quoteAuthor }: HeroData) {
  return (
    <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-xl flex-col gap-3">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-j-on-night-muted">
          <span aria-hidden="true">🏋️ </span>Palestra
        </p>
        <h1 className="text-[34px] font-extrabold leading-[1.1] text-j-on-night md:text-[40px]">
          Allenati oggi,
          <br />
          per andare più lontano.
        </h1>
        <p className="text-[17px] leading-relaxed text-j-on-night-muted">
          Scegli una skill, completa gli esercizi e rafforza le tue competenze.
        </p>
      </div>
      <figure className="max-w-72 rounded-j-note bg-j-note px-5 py-4">
        <blockquote className="text-[15px] leading-6 text-j-on-night">“{quote}”</blockquote>
        <figcaption className="mt-1 text-right text-[13px] font-semibold text-j-on-night-muted">— {quoteAuthor}</figcaption>
      </figure>
    </header>
  );
}
