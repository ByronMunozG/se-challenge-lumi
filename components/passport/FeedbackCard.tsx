interface FeedbackCardProps {
  wentWell: string[]
  areasOfImprovement: string[]
}

export default function FeedbackCard({ wentWell, areasOfImprovement }: FeedbackCardProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 p-3 border border-emerald-100 dark:border-emerald-900/50">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-2 uppercase tracking-wide">
          What went well
        </p>
        <ul className="space-y-1.5">
          {wentWell.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-emerald-900 dark:text-emerald-200">
              <span className="mt-0.5 text-emerald-500 shrink-0">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-lg bg-amber-50 dark:bg-amber-950/30 p-3 border border-amber-100 dark:border-amber-900/50">
        <p className="text-xs font-semibold text-amber-700 dark:text-amber-400 mb-2 uppercase tracking-wide">
          Areas of improvement
        </p>
        <ul className="space-y-1.5">
          {areasOfImprovement.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-amber-900 dark:text-amber-200">
              <span className="mt-0.5 text-amber-500 shrink-0">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
