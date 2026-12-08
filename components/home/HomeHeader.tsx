import Link from "next/link";
import { MagnifyingGlassIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { StatChip } from "@/components/bs/StatChip";
import { HOME_LINKS } from "@/lib/home-links";
import type { HomeCharacter, HomeRhythm } from "@/types/home";

/**
 * Badge del personaggio (solo telefono): a destra del saluto, porta alla sua pagina.
 * TODO: livello e skill sul telefono si vedranno da qui; per ora non si sviluppano (deciso con Giulia).
 */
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

// Saluto, ricerca e Ritmo · XP. La ricerca c'è anche al primo accesso e porta a Studia.
// Sul telefono Ritmo · XP stanno nella barra in alto e accanto al saluto c'è il badge del personaggio.
export function HomeHeader({
  firstName,
  returning,
  rhythm,
  xp,
  character,
}: {
  firstName: string;
  returning: boolean;
  rhythm: HomeRhythm;
  xp: number;
  character: HomeCharacter | null;
}) {
  return (
    <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
      <div className="flex shrink-0 items-center justify-between gap-4">
        <h1 className="font-display text-on-scene">
          <span className="block text-base font-normal text-on-scene-muted">{returning ? "Ciao di nuovo," : "Benvenuta,"}</span>
          <span className="block text-[28px] font-extrabold leading-[34px]">{firstName}</span>
        </h1>
        <CharacterBadge character={character} />
      </div>

      {/* TODO: ricerca reale degli argomenti; per ora apre Studia con ?q= */}
      <form action={HOME_LINKS.search} role="search" className="relative min-w-0 flex-1">
        <MagnifyingGlassIcon aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-ink-muted" />
        <input
          name="q"
          type="search"
          aria-label="Cerca un argomento da studiare"
          placeholder="Cerca un argomento da studiare"
          className="h-12 w-full rounded-control border-2 border-control bg-paper pl-12 pr-4 text-base text-ink placeholder:text-ink-muted"
        />
      </form>

      <div className="hidden flex-wrap gap-2 md:flex">
        <StatChip>
          Ritmo {rhythm.done} di {rhythm.target}
        </StatChip>
        <StatChip>XP {xp}</StatChip>
      </div>
    </header>
  );
}
