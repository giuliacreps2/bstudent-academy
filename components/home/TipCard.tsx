import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useId, type ReactNode } from "react";
import { Note } from "@/components/journal/Note";
import type { HomeTip } from "@/types/home";

/* =====================================================================
   Le proposte, uguali in tutta la Home (home-pausa-telefono-2, home-pausa-computer-2): TipBox è il riquadro col titolo
   dentro, TipCard la card. Si usa sempre TipBox, mai la card da sola: senza titolo non si capisce che è una proposta.
   Nella card copertina, titolo, il perché e la freccia. Si tocca tutta e apre proprio quella lezione o quell'episodio.
   Un tono sopra quello che ha sotto: il lilla è dei quaderni e dello zaino.
   ===================================================================== */

/** Provvisoria: il campo di notte di «Battaglie» */
function SeriesCover() {
  return (
    <svg viewBox="0 0 104 76" className="size-full" aria-hidden="true">
      <rect width="104" height="76" fill="#1c2a63" />
      <circle cx="74" cy="22" r="11" fill="#f5e6c0" />
      <circle cx="20" cy="14" r="1.4" fill="#fff" />
      <circle cx="42" cy="22" r="1.4" fill="#fff" />
      <path d="M0 66V58L24 32l22 26 16-20 42 28v2Z" fill="#34509f" />
      <path d="M38 68l12-18 12 18Z" fill="#e8894a" />
      <rect y="66" width="104" height="10" fill="#b5512c" />
    </svg>
  );
}

export function TipBox({
  tips,
  title = "Nel frattempo guarda…",
  text,
  children,
}: {
  tips: HomeTip[];
  title?: string;
  /** Una riga sotto il titolo */
  text?: string;
  /** Sotto le card: una domanda, «No, riposo» */
  children?: ReactNode;
}) {
  const id = useId();
  return (
    <Note labelId={id} className="@container">
      <h2 id={id} className="text-[22px] font-extrabold leading-tight">
        {title}
      </h2>
      {text && <p className="mt-1 text-[17px] text-j-on-night-muted">{text}</p>}
      <div className={`mt-4 grid gap-2.5 @min-[600px]:gap-3.5 ${tips.length > 1 ? "@min-[600px]:grid-cols-2" : ""}`}>
        {tips.map((tip) => (
          <TipCard key={tip.title} tip={tip} />
        ))}
      </div>
      {children}
    </Note>
  );
}

function TipCard({ tip }: { tip: HomeTip }) {
  return (
    <Link
      href={tip.href}
      className="flex min-w-0 items-center gap-3.5 rounded-j-note bg-j-note p-2.5 pr-3 text-j-on-night transition-colors hover:bg-j-note-hover motion-reduce:transition-none"
    >
      <span className="relative block h-[76px] w-[104px] shrink-0 overflow-hidden rounded-[14px] bg-j-control">
        {tip.cover === "series" ? (
          <SeriesCover />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- fotogramma di riferimento, poi dal catalogo
          <img src="/journal/t2.jpg" alt="" className="size-full object-cover" />
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 right-1.5 flex size-6 items-center justify-center rounded-full bg-j-photocopy text-j-ink"
        >
          <svg viewBox="0 0 24 24" className="ml-px size-3.5" fill="currentColor">
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
          </svg>
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-bold leading-tight">{tip.title}</span>
        <span className="mt-1 block text-[15px] leading-tight text-j-on-night-muted">{tip.reason}</span>
      </span>
      <ArrowRight aria-hidden="true" size={20} strokeWidth={2.5} className="-ml-2.5 shrink-0" />
    </Link>
  );
}
