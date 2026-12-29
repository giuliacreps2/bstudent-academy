import { CampScene } from "@/components/journal/CampScene";
import { Prof } from "@/components/journal/Prof";
import { SENTENCES } from "@/lib/mvp/versionFlow";

/* Immagini finte dei video, finché non ci sono quelli veri. Misure in cqw: seguono il riquadro del video, anche a schermo intero. */

/** Anteprima: fondo colorato, un'emoji grande e la prof */
export function EmojiCover({ emoji, color }: { emoji: string; color: string }) {
  return (
    <div aria-hidden="true" className="relative h-full" style={{ background: color }}>
      <span className="absolute left-[9cqw] top-[10cqw] text-[24cqw] leading-none">{emoji}</span>
      <Prof className="absolute bottom-[5cqw] right-[5cqw] !h-[32cqw] !w-[32cqw]" />
    </div>
  );
}

/** La lavagna col testo; verb: il verbo cerchiato */
export function BoardScene({ verb = false }: { verb?: boolean }) {
  const [before, after] = SENTENCES[1].latin.split(VERB);
  return (
    <div className="relative h-full bg-j-greek-ink">
      <p lang="la" className="px-[6cqw] pt-[6cqw] text-[4.4cqw] font-bold leading-[1.5]">
        {before}
        <span className={verb ? "rounded-[1.5cqw] bg-j-postit px-[1cqw] text-j-ink" : ""}>{VERB}</span>
        {after}
      </p>
      <Prof className="absolute bottom-[25cqw] right-[4cqw] !h-[15cqw] !w-[15cqw] @min-[600px]/video:bottom-[13cqw]" />
    </div>
  );
}
const VERB = "perfregerunt";

/** Il campo di Cesare. Il disegno è verticale: si sposta in su per inquadrare la porta (come VersionChoice) */
export function CampVideo() {
  return (
    <div aria-hidden="true" className="relative h-full overflow-hidden">
      <div className="absolute left-0 top-0 aspect-[390/844] w-full -translate-y-[52%]">
        <CampScene />
      </div>
    </div>
  );
}
