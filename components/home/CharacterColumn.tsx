import Link from "next/link";
import { PencilSquareIcon, SparklesIcon } from "@heroicons/react/24/outline";
import type { HomeCharacter, HomeSkill, HomeSubjectLevel } from "@/types/home";

/** Barra di una skill: oro sulla parte fatta del livello */
function SkillBar({ skill }: { skill: HomeSkill }) {
  const total = skill.pointsInLevel + skill.pointsToNext;
  const width = total > 0 ? Math.round((skill.pointsInLevel / total) * 100) : 0;
  return (
    <li className="flex flex-col gap-1.5">
      <span className="flex items-baseline justify-between gap-2 text-sm">
        <span className="font-bold">{skill.name}</span>
        <span className="text-ink-muted">livello {skill.level}</span>
      </span>
      <span
        role="progressbar"
        aria-label={`${skill.name}, livello ${skill.level}`}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={skill.pointsInLevel}
        aria-valuetext={`${skill.pointsToNext} punti al livello ${skill.level + 1}`}
        className="block h-2 w-full overflow-hidden rounded-full bg-hairline"
      >
        <span className="bs-achievement block h-full rounded-full" style={{ width: `${width}%` }} />
      </span>
    </li>
  );
}

// «Tu»: personaggio piccolo, livello nella materia e le 4 skill. Al primo accesso tutto a zero
// e l'invito a scegliere il personaggio; dopo, il link ai progressi.
export function YouCard({
  character,
  subjectLevel,
  skills,
  first,
}: {
  character: HomeCharacter | null;
  subjectLevel: HomeSubjectLevel;
  skills: HomeSkill[];
  first: boolean;
}) {
  return (
    <section aria-label="Tu" className="bs-paper flex flex-col gap-4 p-5">
      <div className="flex items-center gap-4">
        <Link
          href="/my/character"
          aria-label={character ? `Il tuo personaggio: ${character.name}` : "Il tuo personaggio"}
          className="flex size-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-paper-sunk"
        >
          {character?.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- immagini dei personaggi dal backend
            <img src={character.imageUrl} alt="" className="size-full object-cover" />
          ) : (
            <SparklesIcon aria-hidden="true" className="size-8 text-accent" strokeWidth={1.5} />
          )}
        </Link>
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 className="font-display text-[17px] font-extrabold">
            {subjectLevel.subject} · livello {subjectLevel.level}
          </h2>
          <p className="text-sm text-ink-muted">
            {first
              ? "Si parte da qui: ogni esercizio conta"
              : `${subjectLevel.pointsToNext} punti al livello ${subjectLevel.level + 1}`}
          </p>
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {skills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} />
        ))}
      </ul>

      <Link
        href={first ? "/my/character" : "/my/progress"}
        className="self-start text-sm font-bold text-accent underline underline-offset-4"
      >
        {first ? "Scegli il tuo personaggio" : "Vedi i tuoi progressi"}
      </Link>
    </section>
  );
}

// I tuoi appunti: tutta la card porta al Quaderno, anche al primo accesso.
export function NotesCard({ empty }: { empty: boolean }) {
  return (
    <Link href="/my/notebook" className="bs-paper flex items-center justify-between gap-3 p-4">
      <span className="flex min-w-0 flex-col gap-1">
        <span className="font-display text-[17px] font-extrabold">I tuoi appunti</span>
        <span className="text-sm text-ink-muted">
          {empty ? "Qui ritrovi le spiegazioni che studi" : "Riguarda quello che hai studiato"}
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
