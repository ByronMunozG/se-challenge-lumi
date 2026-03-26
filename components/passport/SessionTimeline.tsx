'use client'

import { useState } from 'react'
import type { CategoryPassport, Course } from '@/lib/types'
import ScoreBar from './ScoreBar'
import FeedbackCard from './FeedbackCard'

interface SessionTimelineProps {
  courses: Course[]
  categories: CategoryPassport[]
  activeCourseId: string
}

export default function SessionTimeline({ courses, categories, activeCourseId }: SessionTimelineProps) {
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [expandedFeedback, setExpandedFeedback] = useState<Set<string>>(new Set())

  const course = courses.find((c) => c.id === activeCourseId)
  const sessions = (course?.sessions ?? []).slice().sort((a, b) => a.number - b.number)
  const allSkills = categories.flatMap((cat) => cat.skills.map((e) => e.skill))

  function getSkillName(skillId: string): string {
    return allSkills.find((s) => s.id === skillId)?.name ?? skillId
  }

  function toggleFeedback(key: string) {
    setExpandedFeedback((prev) => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  const activeSession = sessions.find((s) => s.id === activeSessionId)

  if (sessions.length === 0) {
    return (
      <div className="p-6 text-sm text-muted text-center">
        No sessions found for this course.
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">
          Session Progress
        </h2>
        <p className="text-xs text-muted">
          {sessions.length} sessions — click a node to see detail
        </p>
      </div>

      {/* Timeline strip */}
      <div className="overflow-x-auto pb-2">
        <div className="flex items-start gap-0 min-w-max">
          {sessions.map((session, i) => {
            const isActive = session.id === activeSessionId
            const avgScore =
              session.skillFeedback.length > 0
                ? session.skillFeedback.reduce((sum, f) => sum + f.score, 0) /
                  session.skillFeedback.length
                : null

            return (
              <div key={session.id} className="flex items-center">
                <button
                  onClick={() => {
                    setActiveSessionId(isActive ? null : session.id)
                    setExpandedFeedback(new Set())
                  }}
                  className="flex flex-col items-center gap-2 group w-20"
                >
                  <div
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 font-bold text-sm transition-all ${
                      isActive
                        ? 'border-lumi bg-lumi text-white scale-110'
                        : 'border-border bg-surface text-muted group-hover:border-lumi group-hover:scale-105'
                    }`}
                  >
                    {session.number}
                    {avgScore !== null && (
                      <span
                        className={`absolute -top-1.5 -right-1.5 text-[10px] font-bold px-1 rounded-full leading-5 ${
                          avgScore >= 4.0
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                            : avgScore >= 2.5
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300'
                        }`}
                      >
                        {avgScore.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <span className={`text-xs font-medium text-center leading-tight ${isActive ? 'text-lumi' : 'text-muted'}`}>
                    S{session.number}
                  </span>
                </button>
                {i < sessions.length - 1 && (
                  <div className="w-8 h-0.5 bg-border mx-0.5 mb-5" />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Session detail panel */}
      {activeSession && (
        <div className="rounded-xl border border-border bg-surface overflow-hidden">
          <div className="p-5 border-b border-border">
            <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">
              Session {activeSession.number}
            </p>
            <h3 className="text-base font-bold text-foreground">{activeSession.name}</h3>
          </div>

          <div className="p-5 space-y-5">
            {/* Skill scores */}
            {activeSession.skillFeedback.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">
                  Skill Scores
                </h4>
                <div className="space-y-3">
                  {activeSession.skillFeedback.map((f) => {
                    const feedbackKey = `${activeSession.id}:${f.skillId}`
                    const isExpanded = expandedFeedback.has(feedbackKey)
                    return (
                      <div key={f.skillId}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-medium text-foreground">
                            {getSkillName(f.skillId)}
                          </span>
                          <span className="text-xs font-bold tabular-nums text-foreground ml-2 shrink-0">
                            {f.score.toFixed(1)}
                          </span>
                        </div>
                        <ScoreBar score={f.score} size="sm" />
                        <button
                          onClick={() => toggleFeedback(feedbackKey)}
                          className="mt-1.5 text-xs font-medium text-lumi hover:text-lumi-dark transition-colors"
                        >
                          {isExpanded ? 'Hide feedback ▲' : 'Show feedback ▼'}
                        </button>
                        {isExpanded && (
                          <div className="mt-2">
                            <FeedbackCard
                              wentWell={f.wentWell}
                              areasOfImprovement={f.areasOfImprovement}
                            />
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Assignments */}
            {activeSession.assignments.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-muted uppercase tracking-wide mb-3">
                  Assignments
                </h4>
                <div className="space-y-3">
                  {activeSession.assignments.map((a) => (
                    <div
                      key={a.id}
                      className="rounded-lg border border-border bg-background p-4"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <p className="text-sm font-semibold text-foreground">{a.name}</p>
                        <span className="text-xs font-bold tabular-nums text-lumi shrink-0 bg-lumi-light dark:bg-violet-950/40 px-2 py-0.5 rounded-full">
                          {a.scoreContribution.toFixed(1)} / 5
                        </span>
                      </div>
                      <p className="text-xs text-muted leading-relaxed">
                        {a.submissionDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
