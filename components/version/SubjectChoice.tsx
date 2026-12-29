"use client";

import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { useState } from "react";
import { CampScene } from "@/components/journal/CampScene";
import { Difficulty } from "@/components/version/VersionCard";
import { VERSION_SUBJECTS, type PreviewVersion } from "@/lib/mvp/version";

/* =====================================================================
   Scelta della materia, prima della versione (versione-ingresso-flusso-telefono.png, 29/12/2026).
   Le materie sono due bottoni, uno sopra l'altro; accanto (sotto, sul telefono) la lista delle versioni di quella accesa.
   Un tocco accende la materia; quando è accesa, tutto il bottone è «Scegli». Quella col lucchetto si accende ma non si apre.
   Larghezza della versione consigliata (VersionChoice), divisa a metà: 3 colonne e 3 delle 6.
   ===================================================================== */

type Subject = (typeof VERSION_SUBJECTS)[number];

/** Accesa: fondo nel colore della materia. Spenta: fondo scuro e titolo bianco */
const LIT: Record<Subject["id"], string> = { latino: "bg-j-latin", greco: "bg-j-greek" };
/** Allarga il tocco a tutto il bottone */
const STRETCH = "after:absolute after:inset-0 after:rounded-j-sheet after:content-['']";

function SubjectButton({ subject, on, onSelect }: { subject: Subject; on: boolean; onSelect: () => void }) {
  const { id, title, authors, locked } = subject;
  const action = "mt-auto flex min-h-8 items-center gap-2.5 text-[18px] font-bold";
  return (
    <article
      className={`relative flex min-h-[196px] flex-col items-start rounded-j-sheet p-6 transition-colors motion-reduce:transition-none ${
        on ? `j-on-paper text-j-ink ${LIT[id]}` : "bg-j-note-solid text-j-on-night-muted hover:bg-j-note-solid-hover"
      }`}
    >
      <h2 className={`text-[38px] font-extrabold leading-[1.05] tracking-[-0.01em] ${on ? "" : "text-j-on-night"}`}>
        <button type="button" aria-pressed={on} onClick={onSelect} className={`cursor-pointer text-left ${STRETCH}`}>
          {title}
        </button>
      </h2>
      <p className={`mb-4 mt-2 text-[17px] font-medium leading-snug ${on ? "text-j-ink/80" : ""}`}>{authors}</p>
      {locked ? (
        <p className={action}>
          <Lock aria-hidden="true" size={20} strokeWidth={2.25} /> Arriva presto
        </p>
      ) : (
        <Link href={`/my/version/${id}`} aria-label={`Scegli ${title}`} className={`${action} ${on ? STRETCH : "relative"}`}>
          Scegli <ArrowRight aria-hidden="true" size={20} strokeWidth={2.75} />
        </Link>
      )}
    </article>
  );
}

/** Una riga della lista: si guarda soltanto, quindi niente card, freccia né tocco */
function PreviewRow({ version }: { version: PreviewVersion }) {
  const cover = "size-16 shrink-0 overflow-hidden rounded-j-control";
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-j-hairline py-3 first:pt-0 last:border-0">
      {version.cover ? (
        // eslint-disable-next-line @next/next/no-img-element -- disegno SVG, niente da ottimizzare
        <img src={version.cover} alt="" className={`${cover} object-cover`} />
      ) : (
        <span aria-hidden="true" className={`${cover} flex items-center justify-center bg-j-greek text-[34px] font-extrabold text-j-greek-ink`}>
          {version.initial ?? <CampScene />}
        </span>
      )}
      <div className="flex-[1_1_120px]">
        <p className="text-[17px] font-bold leading-snug">{version.title}</p>
        <p className="text-[15px] leading-normal text-j-on-night-muted">{version.author}</p>
      </div>
      <div className="ml-auto flex flex-col items-end gap-1.5 text-[15px] font-bold leading-tight">
        <Difficulty value={version.difficulty} />
        <span className="whitespace-nowrap">{version.lines} righe</span>
      </div>
    </li>
  );
}

export function SubjectChoice() {
  const [selected, setSelected] = useState<Subject["id"]>("latino");
  const { title, versions } = VERSION_SUBJECTS.find((s) => s.id === selected)!;

  return (
    <div className="@container">
      <h1 className="text-[30px] font-extrabold leading-tight tracking-[-0.01em] md:text-[44px] md:leading-[1.05]">
        Di quale materia è la versione?
      </h1>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-8 md:mt-6 @min-[960px]:grid-cols-2">
        <div className="flex flex-col gap-4">
          {VERSION_SUBJECTS.map((subject) => (
            <SubjectButton
              key={subject.id}
              subject={subject}
              on={subject.id === selected}
              onSelect={() => setSelected(subject.id)}
            />
          ))}
        </div>
        <section aria-live="polite" aria-label={`Versioni di ${title.toLowerCase()}`}>
          {/* La lista sfuma nel fondo scuro: fa capire che è solo un assaggio */}
          <ul className="[mask-image:linear-gradient(to_bottom,black_25%,rgb(0_0_0/0.12))]">
            {versions.map((version) => (
              <PreviewRow key={version.id} version={version} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
