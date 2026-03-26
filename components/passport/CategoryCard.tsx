import { SkillCategory, SkillPassportEntry } from "@/lib/types";
import SkillRow from "./SkillRow";
import ScoreBar from "./ScoreBar";

interface CategoryItem {
  category: SkillCategory;
  skills: SkillPassportEntry[];
  isOpen: boolean;
  toggle: (id: string) => void;
  selectedSkillId: string | null;
  onSelectSkill: (id: string) => void;
}

function scoreLabel(score: number): string {
  if (score >= 4.0) return "Proficient";
  if (score >= 2.5) return "Developing";
  return "Foundational";
}

function scoreLabelColor(score: number): string {
  if (score >= 4.0) return "text-emerald-600 dark:text-emerald-400";
  if (score >= 2.5) return "text-amber-600 dark:text-amber-400";
  return "text-red-600 dark:text-red-400";
}

export default function CategoryItem({
  isOpen,
  toggle,
  category,
  skills,
  selectedSkillId,
  onSelectSkill,
}: CategoryItem) {
  const avgScore =
    skills.length > 0
      ? skills.reduce((sum, e) => sum + e.skill.overallScore, 0) / skills.length
      : 0;

  return (
    <div key={category.id}>
      <button
        onClick={() => toggle(category.id)}
        className="flex w-full gap-4 items-center justify-between py-2.5 px-1 text-sm font-semibold hover:text-foreground transition-colors"
      >
        <div className="flex items-center gap-2 shrink-0 w-36">
          <span className="text-xs">{isOpen ? "▼" : "▶"}</span>
          <span className="truncate">{category.name}</span>
        </div>

        <div className="flex-1">
          <ScoreBar score={category.overallScore} size="sm" />
        </div>

        <div>
          <span className="w-10 shrink-0 text-sm font-bold tabular-nums text-right text-foreground">
            {category.overallScore.toFixed(1)}
          </span>
        </div>

        <span
          className={`w-24 shrink-0 text-xs font-semibold text-right ${scoreLabelColor(category.overallScore)}`}
        >
          {scoreLabel(category.overallScore)}
        </span>
      </button>
      {isOpen && (
        <div className="space-y-0.5 mt-0.5">
          {skills.map((entry) => (
            <SkillRow
              key={entry.skill.id}
              entry={entry}
              isSelected={selectedSkillId === entry.skill.id}
              onSelect={() => onSelectSkill(entry.skill.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
