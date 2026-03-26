import Link from 'next/link'
import Navbar from '@/components/Navbar'

const SAMPLE_PASSPORTS = [
  { id: 'person-1', name: 'Alex Rivera', role: 'Learner', courses: 2 },
  { id: 'person-2', name: 'Jordan Kwame', role: 'Facilitator', courses: 1 },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-md mx-auto space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Skill Passports</h1>
            <p className="text-sm text-muted">
              Select a learner to view their acquired skills, session progress, and feedback.
            </p>
          </div>

          <div className="space-y-3">
            {SAMPLE_PASSPORTS.map((person) => (
              <Link
                key={person.id}
                href={`/passport/${person.id}`}
                className="flex items-center justify-between w-full rounded-xl border border-border bg-surface p-5 shadow-sm hover:shadow-md hover:border-lumi transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lumi to-violet-500 text-white font-bold text-sm select-none">
                    {person.name.split(' ').map((w) => w[0]).join('').toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-lumi transition-colors">
                      {person.name}
                    </p>
                    <p className="text-xs text-muted">
                      {person.role} · {person.courses} course{person.courses !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <span className="text-muted group-hover:text-lumi transition-colors text-lg">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
