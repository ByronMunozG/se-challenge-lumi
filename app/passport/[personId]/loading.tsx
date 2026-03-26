export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* Navbar skeleton */}
      <div className="w-full bg-surface border-b border-border h-14 flex items-center px-6">
        <div className="h-5 w-16 rounded bg-border animate-pulse" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-xl border border-border bg-surface shadow-sm overflow-hidden animate-pulse">
          {/* Tab bar skeleton */}
          <div className="flex gap-6 px-6 border-b border-border py-3">
            <div className="h-4 w-28 rounded bg-border" />
            <div className="h-4 w-32 rounded bg-border/60" />
          </div>
          {/* Category rows skeleton */}
          <div className="px-6 py-5 space-y-4">
            <div className="h-3 w-24 rounded bg-border" />
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-3 w-32 rounded bg-border" />
                <div className="flex-1 h-1.5 rounded-full bg-border" />
                <div className="h-3 w-8 rounded bg-border" />
                <div className="h-3 w-20 rounded bg-border/60" />
              </div>
            ))}
          </div>
          {/* Skill list skeleton */}
          <div className="border-t border-border px-6 py-4 space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 rounded-lg bg-border/40" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
