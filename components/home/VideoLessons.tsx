import Link from "next/link";
import { PlayIcon } from "@heroicons/react/24/solid";
import type { HomeVideoLesson } from "@/types/home";

// Video verticali: il fotogramma del video, sotto il titolo e la durata. Ogni video riapre il pezzo da cui viene.
// Scorrono in orizzontale. Senza fotogramma (dati finti) resta il segno play, finché il backend non lo manda.
// Primo accesso: «Lezioni brevi per cominciare», a partire da «Come funziona BStudent».
export function VideoLessons({ lessons, title }: { lessons: HomeVideoLesson[]; title: string }) {
  if (lessons.length === 0) return null;
  return (
    <section aria-labelledby="riguarda" className="flex flex-col gap-2">
      <h2 id="riguarda" className="font-display text-[17px] font-extrabold text-on-scene">
        {title}
      </h2>
      <ul className="flex snap-x gap-3 overflow-x-auto pb-2 [scrollbar-width:none]">
        {lessons.map((lesson) => (
          <li key={lesson.id} className="w-36 shrink-0 snap-start md:w-40 xl:w-48">
            <Link href={lesson.href} className="group flex flex-col gap-2 text-on-scene">
              <span className="relative block aspect-[9/16] w-full overflow-hidden rounded-paper bg-paper-sunk shadow-paper">
                {lesson.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- fotogrammi dal catalogo
                  <img src={lesson.thumbnailUrl} alt="" className="absolute inset-0 size-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-paper text-accent shadow-paper">
                      <PlayIcon className="size-6" />
                    </span>
                  </span>
                )}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-bold leading-5 group-hover:underline">{lesson.title}</span>
                <span className="text-xs text-on-scene-muted">
                  {lesson.subject ? `${lesson.subject} · ${lesson.durationLabel}` : lesson.durationLabel}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
