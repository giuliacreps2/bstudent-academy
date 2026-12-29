import { useId } from "react";
import { Lock } from "lucide-react";

/* =====================================================================
   Il selettore delle materie, Latino e Greco: lo stesso in tutte le pagine (oggi Versione, poi Impara).
   Un tocco accende la materia nel suo colore; la pagina decide cosa mostrare. Tutto il bottone si tocca.
   - Affiancate, col titolo «Scegli la materia» sopra, un bordo su quella spenta e una linea sotto che le stacca dalla pagina. Se il contenitore della pagina (@container) ha almeno 960px
     stanno una sopra l'altra nella colonna di sinistra e il titolo resta solo per chi ascolta la pagina.
   - Hanno sempre la stessa altezza, con o senza lucchetto.
   - locked: si accende lo stesso, ma porta il lucchetto: è la pagina a non far aprire niente.
   Uso: <SubjectSwitch subjects={[{ id: "latino", title: "Latino" }, …]} value={id} onChange={setId} />
   ===================================================================== */

export type SubjectId = "latino" | "greco";

export type SubjectOption = {
  id: SubjectId;
  title: string;
  locked?: boolean;
};

/** Il colore della materia accesa */
const LIT: Record<SubjectId, string> = {
  latino: "bg-j-latin",
  greco: "bg-j-greek",
};

export function SubjectSwitch({
  subjects,
  value,
  onChange,
}: {
  subjects: SubjectOption[];
  value: SubjectId;
  onChange: (id: SubjectId) => void;
}) {
  const label = useId();
  return (
    <div role="group" aria-labelledby={label} className="border-b border-white/20 pb-8 @min-[960px]:border-0 @min-[960px]:pb-0">
      <p
        id={label}
        className="mb-3 text-[30px] font-extrabold leading-tight @min-[960px]:sr-only"
      >
        Scegli la materia
      </p>
      <div className="grid auto-rows-fr grid-cols-2 gap-3 @min-[960px]:grid-cols-1 @min-[960px]:gap-4">
        {subjects.map(({ id, title, locked }) => {
          const on = id === value;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(id)}
              className={`flex min-h-15 min-w-0 cursor-pointer items-center rounded-j-note border px-4 py-3 text-left transition-colors motion-reduce:transition-none md:p-5 ${
                on
                  ? `j-on-paper border-transparent text-j-ink ${LIT[id]}`
                  : "border-white/25 bg-j-note-solid text-j-on-night-muted hover:bg-j-note-solid-hover @min-[960px]:border-transparent"
              }`}
            >
              <span className="flex w-full flex-wrap items-center justify-between gap-x-3">
                <span
                  className={`text-[22px] font-extrabold leading-tight md:text-[28px] ${on ? "" : "text-j-on-night"}`}
                >
                  {title}
                </span>
                {locked && (
                  <span className="flex items-center gap-2 text-[15px] font-bold">
                    <Lock
                      aria-hidden="true"
                      size={18}
                      strokeWidth={2.5}
                      className="shrink-0"
                    />
                    {/* Sul telefono solo il lucchetto; la scritta resta per chi ascolta la pagina */}
                    <span className="max-md:sr-only">Arriva presto</span>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
