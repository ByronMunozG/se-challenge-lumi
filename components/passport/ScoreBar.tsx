// Scores are on a 0–5 scale

interface ScoreBarProps {
  score: number
  size?: 'sm' | 'md'
}

function scoreColor(score: number): string {
  if (score >= 4.0) return 'bg-emerald-500'
  if (score >= 2.5) return 'bg-amber-500'
  return 'bg-red-500'
}

export default function ScoreBar({ score, size = 'md' }: ScoreBarProps) {
  const pct = Math.min(100, (score / 5) * 100)
  const height = size === 'sm' ? 'h-1.5' : 'h-2'
  return (
    <div
      role="progressbar"
      aria-valuenow={score}
      aria-valuemin={0}
      aria-valuemax={5}
      aria-label={`Score: ${score.toFixed(1)} out of 5`}
      className={`w-full ${height} rounded-full bg-black/10 dark:bg-white/10 overflow-hidden`}
    >
      <div
        className={`h-full rounded-full ${scoreColor(score)} transition-all duration-500`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
