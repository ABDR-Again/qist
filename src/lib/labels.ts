import type {
  AlertSeverity,
  AlertSource,
  CommitmentLabel,
  Decision,
  DocumentStatus,
  Player,
  RasedStatus,
  ReviewState,
  RiskLevel,
} from '../types'

export const CUSTOMER_NAME = 'Ohtman saeed'
export const CUSTOMER_LOCATION = 'المملكة العربية السعودية (الرياض)'
export const EMPLOYEE_NAME = 'Ohtman saeed'
export const EMPLOYEE_ROLE = 'مدير العلاقات'

const RISK_LABELS: Record<RiskLevel, string> = {
  Low: 'منخفض',
  'Moderate-Low': 'متوسط منخفض',
  Moderate: 'متوسط',
  'Moderate-High': 'متوسط مرتفع',
  High: 'مرتفع',
}

const COMMITMENT_LABELS: Record<CommitmentLabel, string> = {
  Strong: 'قوي',
  Moderate: 'متوسط',
  Weak: 'ضعيف',
}

const RASED_LABELS: Record<RasedStatus, string> = {
  Clear: 'واضح',
  Watch: 'مراقبة',
  Alert: 'تنبيه',
}

const DECISION_LABELS: Record<Decision, string> = {
  Approve: 'موافقة',
  'Approve with Adjusted Terms': 'موافقة بشروط معدلة',
  'Manual Review Required': 'مراجعة يدوية مطلوبة',
  'Not Recommended': 'غير موصى به',
}

const REVIEW_LABELS: Record<ReviewState, string> = {
  Approved: 'معتمد',
  'In Progress': 'قيد التنفيذ',
  'Manual Review': 'مراجعة يدوية',
  Declined: 'مرفوض',
  Closed: 'مغلق',
}

const SEVERITY_LABELS: Record<AlertSeverity, string> = {
  High: 'مرتفع',
  Medium: 'متوسط',
  Low: 'منخفض',
  Info: 'معلومة',
}

const SOURCE_LABELS: Record<AlertSource, string> = {
  Qist: 'قسط',
  Rased: 'راصد',
  Reviews: 'المراجعات',
  Tasks: 'المهام',
}

const DOCUMENT_STATUS_LABELS: Record<DocumentStatus, string> = {
  Verified: 'موثق',
  'Needs Review': 'يحتاج مراجعة',
  Pending: 'معلق',
  Missing: 'ناقص',
}

const PLAYER_LABELS: Record<Player, string> = {
  Bank: 'البنك',
  Client: 'العميل',
  Investor: 'المستثمر',
}

export function riskLabel(value: RiskLevel): string {
  return RISK_LABELS[value]
}

export function commitmentLabel(value: CommitmentLabel): string {
  return COMMITMENT_LABELS[value]
}

export function rasedLabel(value: RasedStatus): string {
  return RASED_LABELS[value]
}

export function decisionLabel(value: Decision): string {
  return DECISION_LABELS[value]
}

export function reviewLabel(value: ReviewState): string {
  return REVIEW_LABELS[value]
}

export function severityLabel(value: AlertSeverity): string {
  return SEVERITY_LABELS[value]
}

export function sourceLabel(value: AlertSource): string {
  return SOURCE_LABELS[value]
}

export function documentStatusLabel(value: DocumentStatus): string {
  return DOCUMENT_STATUS_LABELS[value]
}

export function playerLabel(value: Player): string {
  return PLAYER_LABELS[value]
}
