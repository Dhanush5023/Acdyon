export type MatchStatus = 'Strong Match' | 'Good Match' | 'Moderate Fit' | 'Low Fit'

export type PipelineStageId = 'new' | 'screened' | 'shortlisted' | 'interview' | 'offer' | 'hired'

export interface CandidateSkill {
  name: string
  status: 'verified' | 'partial' | 'missing'
  evidence?: string
}

export interface CandidateScoreBreakdown {
  requiredSkills: number
  relevantExperience: number
  projectRelevance: number
  seniority: number
  domainExperience: number
}

export interface Candidate {
  id: string
  anonymousId: string
  name: string
  title: string
  avatarInitials: string
  yearsOfExp: number
  location: string
  matchScore: number
  matchStatus: MatchStatus
  scoreBreakdown: CandidateScoreBreakdown
  skills: CandidateSkill[]
  keyStrength: string
  potentialGap: string
  whyRanked: string[]
  missingOrUnclear: string[]
  careerTrajectory: string[]
  interviewFocus: string
  suggestedQuestions: {
    id: string
    category: 'Technical Probe' | 'Architecture' | 'Production Failure' | 'Collaboration'
    question: string
    targetEvidence: string
  }[]
  stage: PipelineStageId
  lastActivity: string
  appliedRole: string
  rawResumeSnippet: string
  aiContextSummary: string
  scorecardScores?: {
    technicalDepth: number
    productionExp: number
    problemSolving: number
    communication: number
  }
}

export interface JobRole {
  id: string
  title: string
  department: string
  location: string
  type: string
  status: 'Active' | 'Draft' | 'Paused'
  candidateCount: number
  shortlistedCount: number
  interviewCount: number
  offerCount: number
  createdDate: string
  requiredSkills: string[]
  highImportance: string[]
  mediumImportance: string[]
  niceToHave: string[]
  weights: {
    productionML: number
    relevantExp: number
    cloudMLOps: number
    research: number
    leadership: number
  }
  summary: string
}
