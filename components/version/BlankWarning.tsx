import { TertiaryAction } from "@/components/flow/Flow";
import { Popup } from "@/components/flow/Popup";
import { Button } from "@/components/journal/Button";
import { CakeHalf, CakeWhole } from "@/components/version/Cakes";
import { BLANK, CAKES, type Sentence } from "@/lib/mvp/versionFlow";

/* Versione 3b · «Vuoi proprio lasciare in bianco queste righe?»: dopo «Ho finito», solo se ce ne sono. Con le due torte del mockup 12 */

export function BlankWarning({ blank, open, onBack, onGo }: { blank: Sentence[]; open: boolean; onBack: () => void; onGo: () => void }) {
  return (
    <Popup open={open} onClose={onBack} title={BLANK.title} close>
      <ul className="flex flex-col gap-2">
        {blank.map((s) => (
          <li key={s.n} className="text-[17px] leading-snug">
            <b>Frase {s.n}</b>{" "}
            <span lang="la" className="text-j-on-night-muted">
              {s.latin}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 border-t border-white/15 pt-4">
        <h3 className="text-[17px] font-extrabold">{CAKES.title}</h3>
        {[
          { art: <CakeWhole />, ...CAKES.good },
          { art: <CakeHalf />, ...CAKES.bad },
        ].map((c) => (
          <div key={c.title} className="flex flex-wrap items-center gap-3.5">
            {c.art}
            <div className="flex flex-[1_1_140px] flex-col gap-1">
              <h4 className="text-[17px] font-extrabold leading-tight">{c.title}</h4>
              <p className="text-[17px] leading-snug text-j-on-night-muted">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col items-center gap-2">
        <Button onClick={onBack}>{BLANK.back}</Button>
        <TertiaryAction onClick={onGo}>{BLANK.go}</TertiaryAction>
      </div>
    </Popup>
  );
}
