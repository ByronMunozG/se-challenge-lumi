'use client'

import { useState } from 'react'
import type { SkillPassportEntry } from '@/lib/types'
import ScoreBar from './ScoreBar'
import FeedbackCard from './FeedbackCard'

interface SkillDetailProps {
  entry: SkillPassportEntry
  onClose: () => void
  sessionFeedbackMap: Map<string, { wentWell: string[]; areasOfImprovement: string[] }>
}

export default function SkillDetail({ entry, onClose, sessionFeedbackMap }: SkillDetailProps) {
  const { skill, scoreBySession, assignments } = entry
  const [expandedSessions, setExpandedSessions] = useState<Set<string>>(new Set())
  const [showEvidence, setShowEvidence] = useState(false)

  function toggleSession(id: string) {
    setExpandedSessions((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-start justify-between p-5 border-b border-border shrink-0">
        <div>
          <p className="text-xs font-semibold text-muted uppercase tracking-wide mb-1">Skill Detail</p>
          <h2 className="text-lg font-bold text-foreground">{skill.name}</h2>
        </div>
        <button
          onClick={onClose}
          className="text-muted hover:text-foreground transition-colors p-1 -mr-1 text-lg leading-none"
          aria-label="Close detail panel"
        >
          ✕
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Description + overall score */}
        <div className="p-5 border-b border-border">
          <p className="text-sm text-muted mb-4 leading-relaxed">{skill.description}</p>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold text-foreground tabular-nums">
              {skill.overallScore.toFixed(1)}
              <span className="text-sm font-normal text-muted ml-1">/ 5</span>
            </span>
            <div className="flex-1">
              <ScoreBar score={skill.overallScore} />
            </div>
          </div>
        </div>

        {/* Session progression */}
        {scoreBySession.length > 0 && (
          <div className="p-5 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground mb-4">Score by Session</h3>
            <div className="space-y-4">
              {scoreBySession.map((s) => {
                const isExpanded = expandedSessions.has(s.sessionId)
                const feedback = sessionFeedbackMap.get(`${s.sessionId}:${skill.id}`)
                return (
                  <div key={s.sessionId}>
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-xs font-medium text-muted truncate pr-2">
                        S{s.sessionNumber} — {s.sessionName}
                      </p>
                      <span className="text-xs font-bold tabular-nums text-foreground shrink-0">
                        {s.score.toFixed(1)}
                      </span>
                    </div>
                    <ScoreBar score={s.score} size="sm" />
                    {feedback && (
                      <button
                        onClick={() => toggleSession(s.sessionId)}
                        className="mt-2 text-xs font-medium text-lumi hover:text-lumi-dark transition-colors flex items-center gap-1"
                      >
                        {isExpanded ? 'Hide feedback ▲' : 'Show feedback ▼'}
                      </button>
                    )}
                    {isExpanded && feedback && (
                      <div className="mt-2">
                        <FeedbackCard
                          wentWell={feedback.wentWell}
                          areasOfImprovement={feedback.areasOfImprovement}
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Evidence: assignments */}
        {assignments.length > 0 && (
          <div className="p-5">
            <button
              onClick={() => setShowEvidence((v) => !v)}
              className="flex items-center justify-between w-full text-sm font-semibold text-foreground hover:text-lumi transition-colors mb-3"
            >
              <span>View evidence ({assignments.length} assignment{assignments.length !== 1 ? 's' : ''})</span>
              <span className="text-xs">{showEvidence ? '▲' : '▼'}</span>
            </button>
            {showEvidence && (
              <div className="space-y-3">
                {assignments.map((a) => (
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
            )}
          </div>
        )}
      </div>
    </div>
  )
}
