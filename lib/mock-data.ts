import type {
  Assignment,
  CategoryPassport,
  Course,
  Person,
  PersonPassport,
  Session,
  Skill,
  SkillCategory,
  SkillPassportEntry,
  SkillScoreBySession,
} from './types'

// ── Categories ───────────────────────────────────────────────────────────────

const CATEGORIES: SkillCategory[] = [
  { id: 'ai', name: 'AI Skills', overallScore: 4.2 },
  { id: 'data', name: 'Data & Analysis', overallScore: 3.6 },
  { id: 'communication', name: 'Communication', overallScore: 3.4 },
  { id: 'collaboration', name: 'Collaboration', overallScore: 3.8 },
]

// ── Skills ───────────────────────────────────────────────────────────────────

const SKILLS: Skill[] = [
  // AI Skills
  {
    id: 'prompt-engineering',
    categoryId: 'ai',
    name: 'Prompt Engineering',
    description:
      'Ability to craft effective prompts that guide LLMs to produce accurate, relevant, and well-structured outputs across diverse tasks.',
    overallScore: 4.4,
  },
  {
    id: 'llm-evaluation',
    categoryId: 'ai',
    name: 'LLM Evaluation',
    description:
      'Competency in designing and applying systematic evaluation frameworks to assess LLM outputs for correctness, safety, and alignment with business goals.',
    overallScore: 3.9,
  },
  {
    id: 'rag-design',
    categoryId: 'ai',
    name: 'RAG Architecture Design',
    description:
      'Proficiency in designing Retrieval-Augmented Generation pipelines including chunking strategies, vector stores, retrieval tuning, and grounding techniques.',
    overallScore: 4.6,
  },
  // Data & Analysis
  {
    id: 'data-literacy',
    categoryId: 'data',
    name: 'Data Literacy',
    description:
      'Ability to read, interpret, and reason over data — including metrics, charts, and model outputs — to draw meaningful, defensible conclusions.',
    overallScore: 3.7,
  },
  {
    id: 'critical-thinking',
    categoryId: 'data',
    name: 'Critical Thinking',
    description:
      'Ability to evaluate information objectively, identify assumptions, and reason through complex problems to reach well-supported conclusions.',
    overallScore: 3.5,
  },
  // Communication
  {
    id: 'technical-writing',
    categoryId: 'communication',
    name: 'Technical Writing',
    description:
      'Skill in producing clear, well-structured written artefacts — reports, documentation, and summaries — that are accurate and audience-appropriate.',
    overallScore: 3.4,
  },
  {
    id: 'stakeholder-presentation',
    categoryId: 'communication',
    name: 'Stakeholder Presentation',
    description:
      'Competency in conveying technical findings and proposals to non-technical stakeholders through compelling narratives and well-designed visuals.',
    overallScore: 3.3,
  },
  // Collaboration
  {
    id: 'peer-feedback',
    categoryId: 'collaboration',
    name: 'Peer Feedback',
    description:
      'Ability to give and receive constructive feedback that is specific, kind, and actionable — contributing to a culture of continuous improvement.',
    overallScore: 4.0,
  },
  {
    id: 'teamwork',
    categoryId: 'collaboration',
    name: 'Teamwork',
    description:
      'Effectiveness in contributing to shared goals within a team — including task coordination, ownership, and supporting others during challenges.',
    overallScore: 3.6,
  },
]

// ── Course 1 Sessions ────────────────────────────────────────────────────────

const SESSIONS_COURSE1: Session[] = [
  {
    id: 's1-c1',
    courseId: 'course-1',
    number: 1,
    name: 'Introduction to LLMs and Prompting',
    skillFeedback: [
      {
        skillId: 'prompt-engineering',
        score: 3.0,
        wentWell: [
          'Understood the core concept of tokens and context windows quickly',
          'Wrote clear zero-shot prompts for summarisation tasks',
        ],
        areasOfImprovement: [
          'Chain-of-thought prompting patterns need more practice',
          'Prompt length management could be more deliberate',
        ],
      },
      {
        skillId: 'technical-writing',
        score: 2.6,
        wentWell: [
          'Written reflection was well-structured with a clear introduction',
          'Used headers and bullet points to aid readability',
        ],
        areasOfImprovement: [
          'Explanations used too much jargon for a general audience',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s1c1-1',
        sessionId: 's1-c1',
        name: 'Prompt Design Warm-Up',
        submissionDescription:
          'Wrote five prompts for different task types (summarisation, classification, Q&A, generation, transformation) and documented the reasoning behind each design choice.',
        skillIds: ['prompt-engineering'],
        scoreContribution: 3.1,
      },
    ],
  },
  {
    id: 's2-c1',
    courseId: 'course-1',
    number: 2,
    name: 'Advanced Prompt Patterns',
    skillFeedback: [
      {
        skillId: 'prompt-engineering',
        score: 3.6,
        wentWell: [
          'Correctly applied few-shot examples to improve output consistency',
          'Chain-of-thought implementation produced measurably better results on reasoning tasks',
        ],
        areasOfImprovement: [
          'Role prompting was overused where simpler instructions would suffice',
        ],
      },
      {
        skillId: 'critical-thinking',
        score: 3.1,
        wentWell: [
          'Identified when model outputs contained hallucinations by cross-referencing sources',
          'Asked probing questions that led the group to reconsider initial assumptions',
        ],
        areasOfImprovement: [
          'Conclusions sometimes stated before sufficient evidence was gathered',
          'Need to distinguish between correlation and causation in model behaviour observations',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s2c1-1',
        sessionId: 's2-c1',
        name: 'Chain-of-Thought Lab',
        submissionDescription:
          'Applied zero-shot CoT, few-shot CoT, and self-consistency prompting to three reasoning problems. Compared output quality across techniques and identified scenarios where each performs best.',
        skillIds: ['prompt-engineering', 'critical-thinking'],
        scoreContribution: 3.7,
      },
      {
        id: 'a-s2c1-2',
        sessionId: 's2-c1',
        name: 'Prompt Failure Analysis',
        submissionDescription:
          'Documented five common prompt failure modes encountered during the lab, explained the root cause of each, and proposed a corrective prompt pattern.',
        skillIds: ['critical-thinking', 'technical-writing'],
        scoreContribution: 3.2,
      },
    ],
  },
  {
    id: 's3-c1',
    courseId: 'course-1',
    number: 3,
    name: 'Retrieval-Augmented Generation',
    skillFeedback: [
      {
        skillId: 'rag-design',
        score: 3.2,
        wentWell: [
          'Correctly chunked a 40-page PDF using semantic boundaries rather than fixed token counts',
          'Successfully set up a basic vector store and ran similarity searches',
        ],
        areasOfImprovement: [
          'Re-ranking retrieved chunks before passing to the LLM was not attempted',
          'Grounding verification step was missing from the pipeline design',
        ],
      },
      {
        skillId: 'critical-thinking',
        score: 3.4,
        wentWell: [
          'Clearly articulated trade-offs between chunk size and retrieval precision',
          'Identified two edge cases in the naive top-k retrieval approach',
        ],
        areasOfImprovement: [
          'Analysis of embedding model choice lacked depth on out-of-domain performance',
        ],
      },
      {
        skillId: 'data-literacy',
        score: 3.0,
        wentWell: [
          'Correctly interpreted retrieval precision/recall curves',
          'Spotted a data distribution anomaly in the test corpus',
        ],
        areasOfImprovement: [
          'Benchmark results were reported without confidence intervals',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s3c1-1',
        sessionId: 's3-c1',
        name: 'RAG Pipeline Build',
        submissionDescription:
          'Built an end-to-end RAG pipeline over a product documentation corpus. Implemented chunking, embedding, vector storage, retrieval, and answer generation. Tested with 10 representative queries and measured retrieval accuracy.',
        skillIds: ['rag-design', 'critical-thinking', 'data-literacy'],
        scoreContribution: 3.4,
      },
    ],
  },
  {
    id: 's4-c1',
    courseId: 'course-1',
    number: 4,
    name: 'Evaluating AI Systems',
    skillFeedback: [
      {
        skillId: 'llm-evaluation',
        score: 3.5,
        wentWell: [
          'Designed a structured evaluation rubric covering correctness, helpfulness, and safety',
          'Used both automatic metrics (ROUGE, BERTScore) and human-in-the-loop assessment',
        ],
        areasOfImprovement: [
          'Inter-annotator agreement was not measured, making subjective scores unreliable',
          'Adversarial test cases were limited to obvious jailbreak attempts',
        ],
      },
      {
        skillId: 'data-literacy',
        score: 3.5,
        wentWell: [
          'Spotted a data leakage issue in the evaluation benchmark that others missed',
          'Proposed a stratified sampling approach to improve benchmark representativeness',
        ],
        areasOfImprovement: [
          'Could more rigorously quantify confidence intervals on evaluation results',
        ],
      },
      {
        skillId: 'rag-design',
        score: 3.9,
        wentWell: [
          'Applied evaluation techniques specifically to RAG retrieval quality, not just generation',
          'Created a precision/recall measurement framework for retrieved context relevance',
        ],
        areasOfImprovement: ['Latency benchmarking of the retrieval step was not included'],
      },
    ],
    assignments: [
      {
        id: 'a-s4c1-1',
        sessionId: 's4-c1',
        name: 'Evaluation Framework Design',
        submissionDescription:
          'Designed a comprehensive evaluation framework for an LLM-powered customer support chatbot. Defined 12 evaluation dimensions, wrote 30 test cases, and specified measurement methodology for each dimension.',
        skillIds: ['llm-evaluation', 'data-literacy'],
        scoreContribution: 3.5,
      },
    ],
  },
  {
    id: 's5-c1',
    courseId: 'course-1',
    number: 5,
    name: 'Communicating AI to Stakeholders',
    skillFeedback: [
      {
        skillId: 'stakeholder-presentation',
        score: 3.3,
        wentWell: [
          'Translated a complex RAG architecture into a one-page visual explainer',
          'Handled challenging stakeholder questions about hallucinations with clarity',
        ],
        areasOfImprovement: [
          'Storytelling structure could be stronger — lead with business impact before technical details',
        ],
      },
      {
        skillId: 'technical-writing',
        score: 3.2,
        wentWell: [
          'Executive summary was concise and highlighted key risks',
          'Used consistent terminology throughout the written report',
        ],
        areasOfImprovement: [
          'Should quantify risk exposure in business terms (e.g. regulatory fine estimates)',
        ],
      },
      {
        skillId: 'teamwork',
        score: 3.4,
        wentWell: [
          'Took ownership of the slide design and coordinated well with group members',
          'Checked in proactively with teammates who were struggling',
        ],
        areasOfImprovement: [
          'Presentation rehearsal time was not shared equally across the team',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s5c1-1',
        sessionId: 's5-c1',
        name: 'Stakeholder Pitch Deck',
        submissionDescription:
          'Created a 10-slide presentation pitching an AI-powered inventory forecasting system to a board of directors. Included business value, technical approach (simplified), risks, and a phased rollout plan.',
        skillIds: ['stakeholder-presentation', 'technical-writing'],
        scoreContribution: 3.4,
      },
    ],
  },
  {
    id: 's6-c1',
    courseId: 'course-1',
    number: 6,
    name: 'Peer Review & Collaborative Iteration',
    skillFeedback: [
      {
        skillId: 'peer-feedback',
        score: 3.8,
        wentWell: [
          'Provided specific, actionable feedback referencing concrete examples from peers\' work',
          'Received critical feedback gracefully and immediately incorporated suggestions',
        ],
        areasOfImprovement: [
          'Some feedback comments were more evaluative than developmental',
        ],
      },
      {
        skillId: 'teamwork',
        score: 3.6,
        wentWell: [
          'Proactively unblocked a teammate\'s merge conflict during the group build',
          'Kept a shared task tracker updated so the whole team had visibility',
        ],
        areasOfImprovement: [
          'Could share progress updates more frequently during long work blocks',
        ],
      },
      {
        skillId: 'prompt-engineering',
        score: 3.9,
        wentWell: [
          'Iterated on prompts based on peer suggestions and showed measurable improvement',
          'Documented the iterative refinement process clearly in the submission',
        ],
        areasOfImprovement: [
          'Explore prompt compression techniques for production cost optimisation',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s6c1-1',
        sessionId: 's6-c1',
        name: 'Peer Review Round',
        submissionDescription:
          'Reviewed two peers\' RAG pipeline designs. Provided written feedback covering architecture choices, retrieval strategy, evaluation coverage, and documentation clarity. Responded to feedback received on your own design.',
        skillIds: ['peer-feedback', 'teamwork'],
        scoreContribution: 3.9,
      },
    ],
  },
  {
    id: 's7-c1',
    courseId: 'course-1',
    number: 7,
    name: 'Capstone Project Review',
    skillFeedback: [
      {
        skillId: 'prompt-engineering',
        score: 4.4,
        wentWell: [
          'Capstone prompts demonstrated mastery of system prompts, few-shot examples, and output formatting',
          'Iteratively refined prompts based on evaluation results, showing a strong feedback loop',
        ],
        areasOfImprovement: [
          'Explore prompt compression techniques for production cost optimisation',
        ],
      },
      {
        skillId: 'llm-evaluation',
        score: 3.9,
        wentWell: [
          'Built an automated evaluation harness that ran 50 test cases against the capstone model',
          'Created a dashboard showing score trends across model versions',
        ],
        areasOfImprovement: [
          'Human evaluation component could be expanded for subjective quality dimensions',
        ],
      },
      {
        skillId: 'rag-design',
        score: 4.6,
        wentWell: [
          'Implemented hybrid search (dense + sparse) which improved retrieval recall by 18%',
          'Designed a fallback strategy for low-confidence retrievals',
        ],
        areasOfImprovement: [
          'Consider caching frequent queries to reduce latency and cost at scale',
        ],
      },
      {
        skillId: 'data-literacy',
        score: 3.7,
        wentWell: [
          'Capstone included a rigorous data quality audit of the ingestion pipeline',
          'Presented evaluation results with clear visualisations and correct statistical framing',
        ],
        areasOfImprovement: [
          'Some assumptions about production data distribution were not validated',
        ],
      },
      {
        skillId: 'critical-thinking',
        score: 3.5,
        wentWell: [
          'Design decisions were well-justified with explicit trade-off analysis',
          'Identified three failure modes proactively before they were raised by reviewers',
        ],
        areasOfImprovement: [
          'Some assumptions about user behaviour were not validated with data',
        ],
      },
      {
        skillId: 'technical-writing',
        score: 3.4,
        wentWell: [
          'Final report was logically structured with clear signposting',
          'Appendices were thorough and well-referenced from the main body',
        ],
        areasOfImprovement: [
          'Executive summary was dense — should be fully self-contained',
        ],
      },
      {
        skillId: 'stakeholder-presentation',
        score: 3.3,
        wentWell: [
          'Final presentation was compelling and well-paced within the 15-minute slot',
          'Q&A responses were concise and direct',
        ],
        areasOfImprovement: [
          'Fewer slides with stronger visuals would have been more impactful',
        ],
      },
      {
        skillId: 'peer-feedback',
        score: 4.0,
        wentWell: [
          'Gave detailed written feedback on three peer capstones during review week',
          'Feedback was consistently constructive and technically grounded',
        ],
        areasOfImprovement: [
          'Balance depth of technical critique with higher-level strategic suggestions',
        ],
      },
      {
        skillId: 'teamwork',
        score: 3.6,
        wentWell: [
          'Led the retrospective and ensured every team member\'s voice was heard',
          'Documented lessons learned for future cohorts',
        ],
        areasOfImprovement: [
          'Delegation during crunch time could be more explicit',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s7c1-1',
        sessionId: 's7-c1',
        name: 'Capstone: AI-Powered Knowledge Assistant',
        submissionDescription:
          'Designed and prototyped a RAG-based knowledge assistant for an internal legal team. Covered requirements analysis, architecture design (chunking strategy, vector DB selection, LLM choice), evaluation framework with 40 test cases, and a stakeholder presentation.',
        skillIds: [
          'rag-design',
          'prompt-engineering',
          'llm-evaluation',
          'data-literacy',
          'critical-thinking',
          'technical-writing',
          'stakeholder-presentation',
          'peer-feedback',
          'teamwork',
        ],
        scoreContribution: 4.2,
      },
    ],
  },
]

// ── Course 2 Sessions ────────────────────────────────────────────────────────

const SESSIONS_COURSE2: Session[] = [
  {
    id: 's1-c2',
    courseId: 'course-2',
    number: 1,
    name: 'AI Strategy for Leaders',
    skillFeedback: [
      {
        skillId: 'stakeholder-presentation',
        score: 3.0,
        wentWell: [
          'Structured the AI strategy memo with a clear executive summary up front',
          'Used accessible language appropriate for a C-suite audience',
        ],
        areasOfImprovement: [
          'ROI projections needed more rigorous data backing',
          'Risk section was too brief relative to the opportunity section',
        ],
      },
      {
        skillId: 'critical-thinking',
        score: 2.8,
        wentWell: [
          'Identified organisational readiness gaps that peers had overlooked',
          'Challenged optimistic assumptions in the group case study',
        ],
        areasOfImprovement: [
          'Recommendations were sometimes too broad to be actionable',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s1c2-1',
        sessionId: 's1-c2',
        name: 'AI Opportunity Memo',
        submissionDescription:
          'Wrote a 2-page executive memo identifying the top three AI opportunities for a mid-size logistics company, with estimated value, required capabilities, and implementation risks.',
        skillIds: ['stakeholder-presentation', 'critical-thinking'],
        scoreContribution: 3.0,
      },
    ],
  },
  {
    id: 's2-c2',
    courseId: 'course-2',
    number: 2,
    name: 'Building AI Teams & Culture',
    skillFeedback: [
      {
        skillId: 'teamwork',
        score: 3.9,
        wentWell: [
          'Facilitated a workshop exercise that surfaced hidden team tensions constructively',
          'Designed a RACI matrix for an AI project that the whole group found useful',
        ],
        areasOfImprovement: [
          'Could draw on more diverse frameworks beyond Agile for team structuring',
        ],
      },
      {
        skillId: 'peer-feedback',
        score: 4.1,
        wentWell: [
          'Modelled a structured feedback format (situation, behaviour, impact) clearly for peers',
          'Created psychological safety by sharing your own growth areas first',
        ],
        areasOfImprovement: [
          'Written feedback forms could be more concise without losing specificity',
        ],
      },
      {
        skillId: 'technical-writing',
        score: 3.6,
        wentWell: [
          'Team charter document was comprehensive and well-organised',
          'Wrote a clear onboarding guide that a new team member could follow independently',
        ],
        areasOfImprovement: [
          'Some process diagrams were too detailed for the intended audience',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s2c2-1',
        sessionId: 's2-c2',
        name: 'AI Team Design Blueprint',
        submissionDescription:
          'Designed the structure, roles, hiring priorities, and collaboration norms for a 6-person AI team at a retail company. Included a team charter, RACI for the first project, and a 90-day onboarding plan.',
        skillIds: ['teamwork', 'technical-writing'],
        scoreContribution: 3.8,
      },
    ],
  },
  {
    id: 's3-c2',
    courseId: 'course-2',
    number: 3,
    name: 'Communicating AI Results to the Board',
    skillFeedback: [
      {
        skillId: 'stakeholder-presentation',
        score: 3.8,
        wentWell: [
          'Board simulation was delivered with confidence and appropriate pacing',
          'Handled a sceptical question about model reliability with composure and data',
        ],
        areasOfImprovement: [
          'Opening hook could be stronger — start with a business outcome, not a technical fact',
        ],
      },
      {
        skillId: 'data-literacy',
        score: 3.5,
        wentWell: [
          'Translated model accuracy metrics into business-impact language the board understood',
          'Selected the right chart types to communicate trends without overwhelming detail',
        ],
        areasOfImprovement: [
          'Confidence interval visualisations were omitted — important for board risk framing',
        ],
      },
      {
        skillId: 'peer-feedback',
        score: 4.2,
        wentWell: [
          'Post-simulation peer feedback was specific, kind, and immediately actionable',
          'Facilitated the group debrief in a way that ensured quieter voices were heard',
        ],
        areasOfImprovement: [
          'Consider asking permission before offering unsolicited developmental feedback',
        ],
      },
    ],
    assignments: [
      {
        id: 'a-s3c2-1',
        sessionId: 's3-c2',
        name: 'Board-Ready AI Results Deck',
        submissionDescription:
          'Prepared and delivered a 7-slide board presentation summarising the results of a 6-month AI pilot, including business outcomes, model performance, cost analysis, risks, and a go/no-go recommendation with clear next steps.',
        skillIds: ['stakeholder-presentation', 'data-literacy', 'peer-feedback'],
        scoreContribution: 3.8,
      },
    ],
  },
]

// ── Persons & Courses ─────────────────────────────────────────────────────────

const PERSONS: Person[] = [
  { id: 'person-1', name: 'Alex Rivera', role: 'Learner', courseIds: ['course-1', 'course-2'] },
  { id: 'person-2', name: 'Jordan Kwame', role: 'Facilitator', courseIds: ['course-1'] },
]

const COURSES: Course[] = [
  {
    id: 'course-1',
    name: 'Applied AI for Product Teams',
    sessions: SESSIONS_COURSE1,
  },
  {
    id: 'course-2',
    name: 'AI Leadership Fundamentals',
    sessions: SESSIONS_COURSE2,
  },
]

// ── Helpers ───────────────────────────────────────────────────────────────────

function buildSkillPassportEntry(skill: Skill, sessions: Session[]): SkillPassportEntry {
  const scoreBySession: SkillScoreBySession[] = []
  const assignments: Assignment[] = []

  for (const session of sessions) {
    const feedback = session.skillFeedback.find((f) => f.skillId === skill.id)
    if (feedback) {
      scoreBySession.push({
        sessionId: session.id,
        courseId: session.courseId,
        sessionNumber: session.number,
        sessionName: session.name,
        score: feedback.score,
      })
    }
    for (const assignment of session.assignments) {
      if (assignment.skillIds.includes(skill.id)) {
        assignments.push(assignment)
      }
    }
  }

  return { skill, scoreBySession, assignments }
}

// ── Public API ────────────────────────────────────────────────────────────────

export function getPersonPassport(personId: string): PersonPassport | null {
  const person = PERSONS.find((p) => p.id === personId)
  if (!person) return null

  const courses = COURSES.filter((c) => person.courseIds.includes(c.id))
  const allSessions = courses.flatMap((c) => c.sessions)

  const categories: CategoryPassport[] = CATEGORIES.map((category) => {
    const categorySkills = SKILLS.filter((s) => s.categoryId === category.id)
    const skills = categorySkills.map((skill) => buildSkillPassportEntry(skill, allSessions))
    return { category, skills }
  })

  return { person, courses, categories }
}
