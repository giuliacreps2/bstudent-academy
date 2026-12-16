import { PaperCard } from "@/components/journal/PaperCard";
import { ProgressBar } from "@/components/journal/ProgressBar";
import type { SkillCardData } from "@/types/exercises";

// Emoji delle skill (come nel diario della Home); le chiavi sconosciute prendono 🎯
const SKILL_EMOJI: Record<string, string> = { traduzione: "✍️", lessico: "📖", grammatica: "🧩", analisi: "🔍" };

/** Card di quaderno della Palestra (kit Journal, tavola 02): quadretti azzurri, etichetta PALESTRA, barra della materia */
function PracticeSkillCard({ skill, subject }: { skill: SkillCardData; subject: string | null }) {
  const levelText = skill.maxLevel ? `Livello ${skill.level} (massimo)` : `Livello ${skill.level}`;
  return (
    <PaperCard
      href={skill.itemsCount > 0 ? skill.href : undefined}
      title={skill.name}
      tab="Palestra"
      tone="palestra"
      texture="grid"
      emoji={SKILL_EMOJI[skill.icon ?? ""] ?? "🎯"}
      footer={
        <div className="flex flex-col gap-2">
          <ProgressBar
            variant="subject"
            subject={subject ?? undefined}
            surface="paper"
            value={skill.maxLevel ? 100 : Math.min(100, skill.progressPercent)}
            max={100}
            label={`${skill.name}: avanzamento del livello`}
            valueText={levelText}
            size="sm"
          />
          <p className="text-[14px] font-semibold text-j-ink-muted">
            {levelText}
            {skill.itemsCount > 0 ? "" : " · Esercizi in arrivo"}
          </p>
        </div>
      }
    >
      {skill.description}
    </PaperCard>
  );
}

export function PracticeSkillPicker({ skills, subject = null }: { skills: SkillCardData[]; subject?: string | null }) {
  return (
    <section id="skill" aria-labelledby="scegli-skill" className="flex scroll-mt-20 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id="scegli-skill" className="text-[22px] font-extrabold leading-tight text-j-on-night">
          Scegli una skill e inizia ad allenarti
        </h2>
        <p className="text-[15px] text-j-on-night-muted">Ogni esercizio ti fa guadagnare punti nella skill corrispondente.</p>
      </div>

      {skills.length === 0 ? (
        <p className="rounded-j-note bg-j-note p-6 text-center text-[15px] text-j-on-night-muted">
          Gli esercizi di questa materia stanno arrivando: torna a trovarci presto.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {skills.map((skill) => (
            <li key={skill.code}>
              <PracticeSkillCard skill={skill} subject={subject} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
