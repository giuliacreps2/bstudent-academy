import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { StatChip } from "@/components/bs/StatChip";
import Link from "next/link";
import { SparklesIcon } from "@heroicons/react/24/outline";
import type { HomeCharacter, HomeLives, HomeRhythm } from "@/types/home";

const timeFormat = new Intl.DateTimeFormat("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" });

/** Ora in cui torna la prossima vita: solo l'ora, niente conto alla rovescia */
export function rechargeTime(lives: HomeLives): string | null {
  return lives.rechargeAt ? timeFormat.format(new Date(lives.rechargeAt)) : null;
}

/** Badge del personaggio (solo telefono): a destra del saluto, porta alla sua pagina */
function CharacterBadge({ character }: { character: HomeCharacter | null }) {
  return (
    <Link
      href="/my/character"
      aria-label={character ? `Il tuo personaggio: ${character.name}` : "Il tuo personaggio"}
      className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-on-scene/40 bg-paper/10 md:hidden"
    >
      {character?.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- immagini dei personaggi dal backend
        <img src={character.imageUrl} alt="" className="size-full object-cover" />
      ) : (
        <SparklesIcon aria-hidden="true" className="size-8 text-on-scene-muted" strokeWidth={1.5} />
      )}
    </Link>
  );
}

// Saluto, ricerca e Vite · Ritmo · XP. Al primo accesso niente ricerca: una cosa sola da fare.
// Sul telefono Vite · Ritmo · XP stanno nella barra in alto e accanto al saluto c'è il badge del personaggio.
export function HomeHeader({
  firstName,
  returning,
  showSearch,
  lives,
  rhythm,
  xp,
  character,
}: {
  firstName: string;
  returning: boolean;
  showSearch: boolean;
  lives: HomeLives;
  rhythm: HomeRhythm;
  xp: number;
  character: HomeCharacter | null;
}) {
  const noLives = lives.lives === 0;
  const back = rechargeTime(lives);

  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex shrink-0 items-center justify-between gap-4">
        <h1 className="font-display text-on-scene">
          <span className="block text-base font-normal text-on-scene-muted">{returning ? "Ciao di nuovo," : "Ciao,"}</span>
          <span className="block text-[28px] font-extrabold leading-[34px]">{firstName}</span>
        </h1>
        <CharacterBadge character={character} />
      </div>

      {showSearch && (
        // TODO: ricerca reale degli argomenti; per ora porta alle Risorse della Palestra
        <form action="/my/exercises/resources" role="search" className="relative min-w-0 flex-1">
          <MagnifyingGlassIcon aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-muted" />
          <input
            name="q"
            type="search"
            aria-label="Cerca un argomento"
            placeholder="Cerca un argomento"
            className="h-12 w-full rounded-control border-2 border-control bg-paper pl-12 pr-4 text-base text-ink placeholder:text-ink-muted"
          />
        </form>
      )}

      <div className={`hidden flex-wrap gap-2 md:flex ${showSearch ? "" : "lg:ml-auto"}`}>
        <StatChip emphasis={noLives}>
          {noLives ? `Vite 0${back ? ` · tornano alle ${back}` : ""}` : `Vite ${lives.lives}`}
        </StatChip>
        <StatChip>
          Ritmo {rhythm.done} di {rhythm.target}
        </StatChip>
        <StatChip>XP {xp}</StatChip>
      </div>
    </header>
  );
}
