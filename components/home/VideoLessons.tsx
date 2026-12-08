import Link from "next/link";
import { PlayIcon } from "@heroicons/react/24/solid";
import type { HomeVideoLesson } from "@/types/home";

// «Riguarda le lezioni»: video verticali che aprono la videolezione o gli appunti nel Quaderno.
// Scorrono in orizzontale; ogni video è un link con il titolo scritto.
export function VideoLessons({ lessons }: { lessons: HomeVideoLesson[] }) {
  if (lessons.length === 0) return null;
  return (
    <section aria-labelledby="riguarda" className="flex flex-col gap-2">
      <h2 id="riguarda" className="font-display text-[17px] font-extrabold text-on-scene">
        Riguarda le lezioni
      </h2>
      <ul className="flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:none]">
        {lessons.map((lesson) => (
          <li key={lesson.id} className="snap-start">
            <Link
              href={lesson.href}
              className="relative flex aspect-[9/16] w-32 flex-col justify-end overflow-hidden rounded-paper bg-paper-sunk p-3 text-ink shadow-paper"
            >
              {lesson.thumbnailUrl ? (
                // eslint-disable-next-line @next/next/no-img-element -- anteprime del catalogo
                <img src={lesson.thumbnailUrl} alt="" className="absolute inset-0 size-full object-cover" />
              ) : (
                <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-paper text-accent shadow-paper">
                    <PlayIcon className="size-6" />
                  </span>
                </span>
              )}
              <span className="relative rounded-row bg-paper/90 px-2 py-1.5">
                <span className="block text-xs font-bold leading-4">{lesson.title}</span>
                <span className="block text-[11px] text-ink-muted">
                  {lesson.subject} · {lesson.durationLabel}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
