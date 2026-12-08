import Link from "next/link";
import { PencilSquareIcon, SparklesIcon } from "@heroicons/react/24/outline";
import type { HomeCharacter } from "@/types/home";

// Il personaggio sulla scena: si tocca per andare alla sua pagina.
export function CharacterStage({ character, className = "flex" }: { character: HomeCharacter | null; className?: string }) {
  return (
    <Link
      href="/my/character"
      aria-label={character ? `Il tuo personaggio: ${character.name}` : "Scegli il tuo personaggio"}
      className={`h-64 flex-col items-center justify-end ${className} overflow-hidden rounded-paper border border-on-scene/20 bg-paper/10 p-4 text-on-scene`}
    >
      {character?.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- immagini dei personaggi dal backend
        <img src={character.imageUrl} alt="" className="min-h-0 flex-1 object-contain" />
      ) : (
        <SparklesIcon aria-hidden="true" className="mb-auto mt-auto size-16 text-on-scene-muted" strokeWidth={1.5} />
      )}
      <span className="mt-2 text-sm font-bold">
        {character ? `${character.name}${character.stageName ? ` · ${character.stageName}` : ""}` : "Il tuo personaggio"}
      </span>
    </Link>
  );
}

// I tuoi appunti: il Quaderno come strumento, con l'icona che lo apre.
export function NotesCard({ empty }: { empty: boolean }) {
  return (
    <Link href="/my/notebook" className="bs-paper flex items-center justify-between gap-3 p-4">
      <span className="flex min-w-0 flex-col gap-1">
        <span className="font-display text-[17px] font-extrabold">I tuoi appunti</span>
        <span className="text-sm text-ink-muted">
          {empty ? "Qui finiscono le lezioni che leggi nelle missioni" : "Riguarda quello che hai studiato"}
        </span>
      </span>
      <span className="flex shrink-0 flex-col items-center gap-1 text-xs font-bold">
        <span aria-hidden="true" className="flex size-12 items-center justify-center rounded-row bg-paper-sunk text-accent">
          <PencilSquareIcon className="size-6" strokeWidth={2} />
        </span>
        Quaderno
      </span>
    </Link>
  );
}
