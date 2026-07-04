import type {
  CommitmentLabel,
  DimensionScore,
  OptionScores,
  RasedStatus,
  RiskLevel,
  ScoreDimension,
  SimulationResult,
} from '../types'
import { clamp, round2 } from './format'
import { commitmentLabel, riskLabel } from './labels'

/* ------------------------------------------------------------------ */
/* Weights (spec section 9.5)                                          */
/* ------------------------------------------------------------------ */
export const SCORE_WEIGHTS: Record<Exclude<ScoreDimension, 'commitment'>, number> = {
  awareness: 0.3,
  budgeting: 0.2,
  repaymentMindset: 0.2,
  riskAwareness: 0.15,
  consistency: 0.15,
}

export const DIMENSION_LABELS: Record<ScoreDimension, string> = {
  awareness: 'الوعي المالي',
  budgeting: 'سلوك الميزانية',
  repaymentMindset: 'الالتزام بالسداد',
  riskAwareness: 'إدراك المخاطر',
  consistency: 'الاتساق',
  commitment: 'الالتزام',
}

const IMPROVEMENT_TIPS: Record<ScoreDimension, string> = {
  awareness: 'خصص 15 دقيقة أسبوعيًا لمراجعة شرح مبسط عن إدارة المال الشخصي.',
  budgeting: 'حدد سقف إنفاق أسبوعي وراجعه كل مساء أحد.',
  repaymentMindset: 'تعامل مع الأقساط كأول مصروف في الشهر، وليس آخره.',
  riskAwareness: 'تحقق من أي عرض استثماري لدى الجهة التنظيمية السعودية قبل الالتزام بالأموال.',
  consistency: 'فعّل تحويلًا ثابتًا يوم الراتب لبناء نمط مالي مستقر.',
  commitment: 'استخدم الخصم التلقائي لالتزام متكرر واحد على الأقل لبناء سجل منتظم.',
}

const DIMENSIONS: ScoreDimension[] = [
  'awareness',
  'budgeting',
  'repaymentMindset',
  'riskAwareness',
  'consistency',
  'commitment',
]

/* ------------------------------------------------------------------ */
/* Core calculations                                                   */
/* ------------------------------------------------------------------ */
function average(selected: OptionScores[], dim: ScoreDimension): number {
  if (selected.length === 0) return 0
  return selected.reduce((sum, s) => sum + s[dim], 0) / selected.length
}

/** Weighted Financial Awareness Score (0–100). */
export function computeAwarenessScore(selected: OptionScores[]): number {
  if (selected.length === 0) return 0
  const raw =
    average(selected, 'awareness') * SCORE_WEIGHTS.awareness +
    average(selected, 'budgeting') * SCORE_WEIGHTS.budgeting +
    average(selected, 'repaymentMindset') * SCORE_WEIGHTS.repaymentMindset +
    average(selected, 'riskAwareness') * SCORE_WEIGHTS.riskAwareness +
    average(selected, 'consistency') * SCORE_WEIGHTS.consistency
  return Math.round(clamp(raw, 0, 100))
}

/** Risk mapping (spec section 9.5). */
export function riskLevelFromScore(score: number): RiskLevel {
  if (score >= 85) return 'Low'
  if (score >= 70) return 'Moderate-Low'
  if (score >= 55) return 'Moderate'
  if (score >= 40) return 'Moderate-High'
  return 'High'
}

/** Commitment = average of repaymentMindset and consistency. */
export function computeCommitment(selected: OptionScores[]): { value: number; label: CommitmentLabel } {
  const value = Math.round(
    (average(selected, 'repaymentMindset') + average(selected, 'consistency')) / 2,
  )
  const label: CommitmentLabel = value >= 80 ? 'Strong' : value >= 60 ? 'Moderate' : 'Weak'
  return { value, label }
}

/** Detect a high-risk contradiction: answers that swing wildly between prudent and reckless. */
function hasContradiction(selected: OptionScores[]): boolean {
  if (selected.length < 2) return false
  const spread = (dim: ScoreDimension) => {
    const values = selected.map((s) => s[dim])
    return Math.max(...values) - Math.min(...values)
  }
  return spread('consistency') > 40 || spread('riskAwareness') > 50
}

/** Rased consistency status (spec section 9.5). */
export function computeRased(selected: OptionScores[]): SimulationResult['rased'] {
  const consistency = Math.round(average(selected, 'consistency'))
  const contradiction = hasContradiction(selected)

  let status: RasedStatus
  if (consistency >= 70 && !contradiction) status = 'Clear'
  else if (consistency >= 50) status = 'Watch'
  else status = 'Alert'

  const note =
    status === 'Clear'
      ? 'الإجابات متسقة داخليًا، ولم يتم اكتشاف تناقض بين السيناريوهات.'
      : status === 'Watch'
        ? 'تم اكتشاف تباين بسيط بين الإجابات، ويوصى بالمراقبة الدورية.'
        : 'تم اكتشاف عدم اتساق جوهري بين الإجابات، ويلزم التحقق اليدوي.'

  return { status, consistency, note }
}

/** Per-dimension averages for the results screens. */
export function computeDimensionScores(selected: OptionScores[]): DimensionScore[] {
  return DIMENSIONS.map((dimension) => ({
    dimension,
    label: DIMENSION_LABELS[dimension],
    score: Math.round(average(selected, dimension)),
  }))
}

/* ------------------------------------------------------------------ */
/* Rule-based "AI" summary                                             */
/* ------------------------------------------------------------------ */
export function buildAiSummary(
  name: string,
  score: number,
  riskLevel: RiskLevel,
  commitment: { value: number; label: CommitmentLabel },
  rased: SimulationResult['rased'],
  strengths: DimensionScore[],
  improvements: DimensionScore[],
): string {
  const firstName = name.split(' ')[0]
  const quality =
    score >= 85 ? 'ممتازًا' : score >= 70 ? 'قويًا' : score >= 55 ? 'قيد التطور' : 'محدودًا'

  const strengthPhrase =
    strengths.length >= 2
      ? `${strengths[0].label} و${strengths[1].label}`
      : strengths[0]?.label ?? 'العادات المالية الأساسية'

  const rasedLine =
    rased.status === 'Clear'
      ? 'وجد راصد أن الإجابات متسقة داخليًا، مما يدعم بصمة ائتمانية سلوكية موثوقة.'
      : rased.status === 'Watch'
        ? 'لاحظ راصد تباينًا بسيطًا بين الإجابات؛ لذلك يوصى بالمراقبة الدورية.'
        : 'اكتشف راصد تناقضات جوهرية؛ لذلك يلزم التحقق اليدوي قبل الاعتماد على هذا الملف.'

  const improvementLine =
    improvements.length > 0
      ? ` وسيؤدي تحسين ${improvements[0].label} بشكل مركز إلى تقوية الملف أكثر.`
      : ''

  return (
    `يُظهر ${firstName} وعيًا ماليًا ${quality} (${score}/100)، مع أنماط قرار تدعم ${strengthPhrase}. ` +
    `تم تقييم مستوى المخاطر بأنه ${riskLabel(riskLevel)}، وتشير إشارات السداد إلى التزام ${commitmentLabel(commitment.label)}. ` +
    rasedLine +
    improvementLine
  )
}

/* ------------------------------------------------------------------ */
/* Full result assembly                                                */
/* ------------------------------------------------------------------ */
export function computeSimulationResult(
  selected: OptionScores[],
  customerName: string,
): SimulationResult {
  const score = computeAwarenessScore(selected)
  const riskLevel = riskLevelFromScore(score)
  const commitment = computeCommitment(selected)
  const rased = computeRased(selected)
  const dimensions = computeDimensionScores(selected)

  const sorted = [...dimensions].sort((a, b) => b.score - a.score)
  const strengths = sorted.slice(0, 3)
  const improvements = sorted
    .slice(-2)
    .reverse()
    .map((d) => ({ ...d, tip: IMPROVEMENT_TIPS[d.dimension] }))

  const summary = buildAiSummary(
    customerName,
    score,
    riskLevel,
    commitment,
    rased,
    strengths,
    improvements,
  )

  return { customerName, score, riskLevel, commitment, rased, summary, strengths, improvements, dimensions }
}

/* ------------------------------------------------------------------ */
/* Derived transaction defaults (spec section 9.6)                     */
/* ------------------------------------------------------------------ */

/** Client risk derived from the SimuLend score, clamped to 0.1–0.9. */
export function deriveClientRisk(score: number): number {
  return clamp(round2((100 - score) / 100), 0.1, 0.9)
}

/** Client commitment derived from the commitment indicator, clamped to 0.3–1.0. */
export function deriveClientCommitment(commitmentValue: number): number {
  return clamp(round2(commitmentValue / 100), 0.3, 1)
}
