export type PersonRole = 'Learner' | 'Facilitator'

export interface SkillCategory {
  id: string
  name: string
  overallScore: number
}

export interface Skill {
  id: string
  categoryId: string
  name: string
  description: string
  overallScore: number
}

export interface Assignment {
  id: string
  sessionId: string
  name: string
  submissionDescription: string
  skillIds: string[]
  scoreContribution: number
}

export interface SessionSkillFeedback {
  skillId: string
  score: number
  wentWell: string[]
  areasOfImprovement: string[]
}

export interface Session {
  id: string
  courseId: string
  number: number
  name: string
  skillFeedback: SessionSkillFeedback[]
  assignments: Assignment[]
}

export interface Course {
  id: string
  name: string
  sessions: Session[]
}

export interface Person {
  id: string
  name: string
  role: PersonRole
  courseIds: string[]
}

export interface SkillScoreBySession {
  sessionId: string
  courseId: string
  sessionNumber: number
  sessionName: string
  score: number
}

export interface SkillPassportEntry {
  skill: Skill
  scoreBySession: SkillScoreBySession[]
  assignments: Assignment[]
}

export interface CategoryPassport {
  category: SkillCategory
  skills: SkillPassportEntry[]
}

export interface PersonPassport {
  person: Person
  courses: Course[]
  categories: CategoryPassport[]
}
