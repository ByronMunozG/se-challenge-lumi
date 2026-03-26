'use client'

import type { SkillPassportEntry } from '@/lib/types'
import ScoreBar from './ScoreBar'

interface SkillRowProps {
  entry: SkillPassportEntry
  isSelected: boolean
  onSelect: () => void
}

export default function SkillRow({ entry, isSelected, onSelect }: SkillRowProps) {
  const { skill } = entry
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
        isSelected
          ? 'bg-lumi-light dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800'
          : 'hover:bg-black/[.03] dark:hover:bg-white/[.04] border border-transparent'
      }`}
    >
      <div className="flex items-center justify-between gap-3 mb-1.5">
        <span className={`text-sm font-medium truncate ${isSelected ? 'text-lumi dark:text-violet-300' : 'text-foreground'}`}>
          {skill.name}
        </span>
        <span className={`text-sm font-bold shrink-0 tabular-nums ${isSelected ? 'text-lumi dark:text-violet-400' : 'text-muted'}`}>
          {skill.overallScore.toFixed(1)}
        </span>
      </div>
      <ScoreBar score={skill.overallScore} size="sm" />
    </button>
  )
}
