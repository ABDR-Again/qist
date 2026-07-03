/* ------------------------------------------------------------------ */
/* Routing                                                             */
/* ------------------------------------------------------------------ */
export type Route =
  | 'login'
  | 'home'
  | 'sim-intro'
  | 'simulation'
  | 'sim-results'
  | 'transaction'
  | 'qist-results'
  | 'dashboard'
  | 'customer-report'
  | 'rased'
  | 'cases'
  | 'customer-360'
  | 'documents'
  | 'alerts'
  | 'reports'
  | 'settings'
  | 'final-offer'

/* ------------------------------------------------------------------ */
/* SimuLend                                                            */
/* ------------------------------------------------------------------ */
export interface OptionScores {
  awareness: number
  budgeting: number
  repaymentMindset: number
  riskAwareness: number
  consistency: number
  commitment: number
}

export type ScoreDimension = keyof OptionScores

export interface ScenarioOption {
  id: 'A' | 'B' | 'C' | 'D'
  text: string
  scores: OptionScores
}

export interface Scenario {
  id: number
  title: string
  situation: string
  options: ScenarioOption[]
}

export type RiskLevel = 'Low' | 'Moderate-Low' | 'Moderate' | 'Moderate-High' | 'High'
export type CommitmentLabel = 'Strong' | 'Moderate' | 'Weak'
export type RasedStatus = 'Clear' | 'Watch' | 'Alert'

export interface DimensionScore {
  dimension: ScoreDimension
  label: string
  score: number
}

export interface SimulationResult {
  customerName: string
  score: number
  riskLevel: RiskLevel
  commitment: { value: number; label: CommitmentLabel }
  rased: { status: RasedStatus; consistency: number; note: string }
  summary: string
  strengths: DimensionScore[]
  improvements: (DimensionScore & { tip: string })[]
  dimensions: DimensionScore[]
}

/* ------------------------------------------------------------------ */
/* Qist (Shapley fairness engine)                                      */
/* ------------------------------------------------------------------ */
export type Player = 'Bank' | 'Client' | 'Investor'

export interface QistInput {
  financingAmount: number
  bankShare: number // percentage 0–100 (capital contribution)
  investorShare: number // percentage 0–100 (capital contribution)
  clientRisk: number // 0.1–0.9
  clientCommitment: number // 0.3–1.0
  expectedReturnRate: number // percentage
  realizedReturnRate?: number // percentage
  traditionalSplit: Record<Player, number> // decimals, sums to 1
}

export interface QistResult {
  returnPool: number
  shapley: Record<Player, number> // currency
  fairShare: Record<Player, number> // decimals, sums to 1
  traditionalSplit: Record<Player, number>
  differences: Record<Player, number> // fair − traditional (decimals)
  maxDeviation: number
  threshold: number
  flaggedForReview: boolean
  explanation: string
}

/* ------------------------------------------------------------------ */
/* Recommendation                                                      */
/* ------------------------------------------------------------------ */
export type Decision =
  | 'Approve'
  | 'Approve with Adjusted Terms'
  | 'Manual Review Required'
  | 'Not Recommended'

export interface RecommendationCheck {
  label: string
  pass: boolean
}

export interface Recommendation {
  decision: Decision
  explanation: string
  checks: RecommendationCheck[]
}

/* ------------------------------------------------------------------ */
/* Operational mock data                                               */
/* ------------------------------------------------------------------ */
export type ReviewState = 'Approved' | 'In Progress' | 'Manual Review' | 'Declined' | 'Closed'

export interface CaseRecord {
  id: string
  customer: string
  score: number
  riskLevel: RiskLevel
  qistDeviation: number // decimal
  rased: RasedStatus
  stage: string
  reviewState: ReviewState
}

export type AlertSeverity = 'High' | 'Medium' | 'Low' | 'Info'
export type AlertSource = 'Qist' | 'Rased' | 'Reviews' | 'Tasks'

export interface AlertItem {
  id: string
  severity: AlertSeverity
  source: AlertSource
  title: string
  detail: string
  time: string
}

export type DocumentStatus = 'Verified' | 'Needs Review' | 'Pending' | 'Missing'

export interface DocumentRecord {
  id: string
  name: string
  status: DocumentStatus
  meta: string
}

/* ------------------------------------------------------------------ */
/* Toasts                                                              */
/* ------------------------------------------------------------------ */
export type ToastTone = 'success' | 'info' | 'warning'

export interface Toast {
  id: number
  message: string
  tone: ToastTone
}
