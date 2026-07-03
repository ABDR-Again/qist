import type { AlertItem, CaseRecord, DocumentRecord } from '../types'

/* ------------------------------------------------------------------ */
/* Demo customer (spec section 11)                                     */
/* ------------------------------------------------------------------ */
export const MOCK_CUSTOMER = {
  name: 'Ahmed Khan',
  id: 'CUST-009872',
  segment: 'Salaried',
  income: '4,800 / month',
  location: 'Lahore, Pakistan',
  employer: 'Netline Systems (Pvt) Ltd',
  tenureAtEmployer: '4 years 2 months',
  cnic: '35202-••••••-3',
  phone: '+92 300 ••• ••41',
  email: 'ahmed.khan@demo.mail',
  appliedDate: '18 Jun 2026',
  requestedAmount: 1_000_000,
  requestedTenureMonths: 36,
}

/* ------------------------------------------------------------------ */
/* Cases (10)                                                          */
/* ------------------------------------------------------------------ */
export const CASES: CaseRecord[] = [
  { id: 'CASE-2101', customer: 'Ahmed Khan',    score: 84, riskLevel: 'Moderate-Low',  qistDeviation: 0.143, rased: 'Clear', stage: 'Decision Review', reviewState: 'Manual Review' },
  { id: 'CASE-2102', customer: 'Fatima Noor',   score: 91, riskLevel: 'Low',           qistDeviation: 0.062, rased: 'Clear', stage: 'Offer Accepted',  reviewState: 'Approved' },
  { id: 'CASE-2103', customer: 'Bilal Hussain', score: 58, riskLevel: 'Moderate',      qistDeviation: 0.098, rased: 'Watch', stage: 'Documents',       reviewState: 'In Progress' },
  { id: 'CASE-2104', customer: 'Sana Iqbal',    score: 88, riskLevel: 'Low',           qistDeviation: 0.041, rased: 'Clear', stage: 'Offer Sent',      reviewState: 'Approved' },
  { id: 'CASE-2105', customer: 'Usman Tariq',   score: 47, riskLevel: 'Moderate-High', qistDeviation: 0.112, rased: 'Watch', stage: 'Simulation',      reviewState: 'Manual Review' },
  { id: 'CASE-2106', customer: 'Hina Raza',     score: 76, riskLevel: 'Moderate-Low',  qistDeviation: 0.075, rased: 'Clear', stage: 'Qist Run',        reviewState: 'In Progress' },
  { id: 'CASE-2107', customer: 'Danish Ali',    score: 35, riskLevel: 'High',          qistDeviation: 0.189, rased: 'Alert', stage: 'Review',          reviewState: 'Declined' },
  { id: 'CASE-2108', customer: 'Mariam Shah',   score: 69, riskLevel: 'Moderate',      qistDeviation: 0.128, rased: 'Clear', stage: 'Decision Review', reviewState: 'Manual Review' },
  { id: 'CASE-2109', customer: 'Zain Malik',    score: 81, riskLevel: 'Moderate-Low',  qistDeviation: 0.059, rased: 'Clear', stage: 'Offer Sent',      reviewState: 'Approved' },
  { id: 'CASE-2110', customer: 'Ayesha Karim',  score: 73, riskLevel: 'Moderate-Low',  qistDeviation: 0.084, rased: 'Watch', stage: 'Monitoring',      reviewState: 'Closed' },
]

export const CASE_TABS = ['All Cases', 'In Progress', 'Manual Review', 'Approved', 'Declined', 'Closed'] as const

/* ------------------------------------------------------------------ */
/* Alerts (8)                                                          */
/* ------------------------------------------------------------------ */
export const ALERTS: AlertItem[] = [
  { id: 'AL-01', severity: 'High',   source: 'Qist',    title: 'Qist Fair Share deviation above threshold', detail: 'CASE-2101 · Bank allocation deviates 14.3% vs the 12% review limit.', time: '12 min ago' },
  { id: 'AL-02', severity: 'High',   source: 'Rased',   title: 'Possible inconsistency detected',           detail: 'CASE-2107 · Declared spending pattern does not match observed behaviour.', time: '38 min ago' },
  { id: 'AL-03', severity: 'Medium', source: 'Reviews', title: 'Manual review recommended',                 detail: 'CASE-2108 · Deviation of 12.8% sits just above the review threshold.', time: '1 h ago' },
  { id: 'AL-04', severity: 'Info',   source: 'Reviews', title: 'Case approved',                             detail: 'CASE-2104 · Sana Iqbal — approved with standard terms.', time: '2 h ago' },
  { id: 'AL-05', severity: 'Medium', source: 'Rased',   title: 'Monitoring update available',               detail: 'CASE-2110 · Behavioural match refreshed after new statement data.', time: '3 h ago' },
  { id: 'AL-06', severity: 'Low',    source: 'Tasks',   title: 'Document uploaded',                         detail: 'CASE-2103 · Salary slip received — pending verification.', time: '4 h ago' },
  { id: 'AL-07', severity: 'Low',    source: 'Tasks',   title: 'Advisor callback scheduled',                detail: 'CASE-2109 · Zain Malik requested a call about offer terms.', time: 'Yesterday' },
  { id: 'AL-08', severity: 'Info',   source: 'Qist',    title: 'Qist engine run completed',                 detail: 'CASE-2106 · Allocation within threshold (7.5%). No action needed.', time: 'Yesterday' },
]

export const ALERT_TABS = ['All', 'Qist', 'Rased', 'Reviews', 'Tasks'] as const

/* ------------------------------------------------------------------ */
/* Documents (6)                                                       */
/* ------------------------------------------------------------------ */
export const DOCUMENTS: DocumentRecord[] = [
  { id: 'DOC-1', name: 'CNIC / Identity Card',     status: 'Verified',     meta: 'Uploaded 18 Jun · 1.2 MB · NADRA check passed' },
  { id: 'DOC-2', name: 'Salary Slip',              status: 'Verified',     meta: 'Uploaded 18 Jun · 240 KB · Matches declared income' },
  { id: 'DOC-3', name: 'Bank Statement',           status: 'Needs Review', meta: 'Uploaded 19 Jun · 3.4 MB · 6-month statement' },
  { id: 'DOC-4', name: 'Business Documents',       status: 'Pending',      meta: 'Not applicable for salaried segment — optional' },
  { id: 'DOC-5', name: 'Signed Application Form',  status: 'Verified',     meta: 'Uploaded 18 Jun · 620 KB · e-signature valid' },
  { id: 'DOC-6', name: 'Additional Documents',     status: 'Missing',      meta: 'Utility bill or proof of address requested' },
]

export const KYC_CHECKLIST = [
  { label: 'Identity verified against national database', done: true },
  { label: 'Employment and income cross-checked', done: true },
  { label: 'Sanctions and watchlist screening', done: true },
  { label: 'Address verification', done: false },
  { label: 'Source of funds declaration', done: true },
]

/* ------------------------------------------------------------------ */
/* Activity / timeline                                                 */
/* ------------------------------------------------------------------ */
export const RECENT_ACTIVITY = [
  { title: 'Simulation completed', detail: 'Financial Awareness Score generated for Ahmed Khan.', time: '24 min ago' },
  { title: 'Rased pre-financing check', detail: 'Responses consistent — status Clear.', time: '22 min ago' },
  { title: 'Transaction drafted', detail: 'PKR 1,000,000 · 40 / 60 capital split · 14.5% expected return.', time: '10 min ago' },
  { title: 'Qist engine run', detail: 'Fair-share allocation computed across all six coalitions.', time: '2 min ago' },
]

export const CASE_TIMELINE = [
  { title: 'Application received', time: '18 Jun 2026 · 10:12', done: true },
  { title: 'Simulation completed — score 84', time: '18 Jun 2026 · 10:41', done: true },
  { title: 'Documents uploaded (5 of 6)', time: '19 Jun 2026 · 09:05', done: true },
  { title: 'Qist engine run — deviation 14.3%', time: '19 Jun 2026 · 09:22', done: true },
  { title: 'Awaiting decision review', time: 'In progress', done: false },
]

export const NEXT_ACTIONS = [
  'Resolve Qist deviation review (above 12% threshold)',
  'Request proof of address (Additional Documents)',
  'Verify 6-month bank statement',
  'Confirm final tenure preference with customer',
]

/* ------------------------------------------------------------------ */
/* Rased monitoring                                                    */
/* ------------------------------------------------------------------ */
export const DECLARED_OBSERVED = [
  { metric: 'Monthly spending', declared: 'PKR 45,000', observed: 'PKR 47,200', match: true },
  { metric: 'Savings habit', declared: 'Regular (monthly)', observed: 'Regular — 9 of 10 months', match: true },
  { metric: 'Installment priority', declared: 'Paid first', observed: 'Paid within due window', match: true },
  { metric: 'Discretionary spending', declared: 'Low', observed: 'Spike in week 3 (+9%)', match: false },
]

export const RASED_SIGNALS = [
  { severity: 'Info' as const,   title: 'Baseline fingerprint created', detail: 'Cognitive credit fingerprint stored from simulation.', time: '18 Jun' },
  { severity: 'Low' as const,    title: 'Statement data synced', detail: '6-month statement ingested for behavioural match.', time: '19 Jun' },
  { severity: 'Medium' as const, title: 'Spending variance in week 3', detail: 'Discretionary spending +9% vs declared pattern.', time: '26 Jun' },
  { severity: 'Info' as const,   title: 'Behavioural match refreshed', detail: 'Overall match holding at 91%.', time: '01 Jul' },
]

/* ------------------------------------------------------------------ */
/* Analytics                                                           */
/* ------------------------------------------------------------------ */
export const ANALYTICS = {
  avgAwareness: 76,
  approvalRate: 0.64,
  manualReviewRate: 0.18,
  avgQistDeviation: 0.094,
  activeMonitored: 42,
  rasedAlerts: 5,
  awarenessTrend: [68, 71, 70, 74, 73, 77, 79, 82], // last 8 weeks
  approvalsByMonth: [
    { label: 'Jan', value: 34 },
    { label: 'Feb', value: 41 },
    { label: 'Mar', value: 38 },
    { label: 'Apr', value: 47 },
    { label: 'May', value: 52 },
    { label: 'Jun', value: 58 },
  ],
  deviationDistribution: [
    { label: 'Below 5%', value: 46, color: 'var(--color-teal)' },
    { label: '5–12%', value: 38, color: 'var(--color-gold)' },
    { label: 'Above 12%', value: 16, color: 'var(--color-danger)' },
  ],
  byRiskLevel: [
    { risk: 'Low', cases: 128, avgScore: 88, approval: 0.91 },
    { risk: 'Moderate-Low', cases: 176, avgScore: 78, approval: 0.74 },
    { risk: 'Moderate', cases: 121, avgScore: 63, approval: 0.48 },
    { risk: 'Moderate-High', cases: 64, avgScore: 47, approval: 0.21 },
    { risk: 'High', cases: 31, avgScore: 33, approval: 0.06 },
  ],
  byStage: [
    { stage: 'Simulation', cases: 58 },
    { stage: 'Documents', cases: 44 },
    { stage: 'Qist Run', cases: 37 },
    { stage: 'Decision Review', cases: 29 },
    { stage: 'Offer Sent', cases: 22 },
    { stage: 'Monitoring', cases: 42 },
  ],
}
