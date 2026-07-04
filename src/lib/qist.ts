import type { Player, QistInput, QistResult } from '../types'
import { pct } from './format'
import { playerLabel } from './labels'

export const PLAYERS: Player[] = ['Bank', 'Client', 'Investor']

export const DEFAULT_TRADITIONAL_SPLIT: Record<Player, number> = {
  Bank: 0.4,
  Client: 0.35,
  Investor: 0.25,
}

export const DEFAULT_REVIEW_THRESHOLD = 0.12
export const BASE_YIELD = 0.02

const PERMUTATIONS: Player[][] = [
  ['Bank', 'Client', 'Investor'],
  ['Bank', 'Investor', 'Client'],
  ['Client', 'Bank', 'Investor'],
  ['Client', 'Investor', 'Bank'],
  ['Investor', 'Bank', 'Client'],
  ['Investor', 'Client', 'Bank'],
]

export function returnPool(input: QistInput): number {
  const rate =
    input.realizedReturnRate && input.realizedReturnRate > 0
      ? input.realizedReturnRate
      : input.expectedReturnRate
  return (input.financingAmount * rate) / 100
}

export function coalitionValue(coalition: readonly Player[], input: QistInput): number {
  const size = coalition.length
  if (size <= 1) return 0

  const R = returnPool(input)
  if (size === 3) return R

  const has = (p: Player) => coalition.includes(p)

  if (has('Bank') && has('Investor')) {
    return input.financingAmount * BASE_YIELD
  }
  if (has('Bank') && has('Client')) {
    return R * (input.bankShare / 100) * (0.6 + 0.2 * input.clientCommitment)
  }
  if (has('Client') && has('Investor')) {
    return R * (input.investorShare / 100) * (0.55 + 0.25 * (1 - input.clientRisk))
  }
  return 0
}

export function computeQist(
  input: QistInput,
  reviewThreshold: number = DEFAULT_REVIEW_THRESHOLD,
): QistResult {
  const shapley: Record<Player, number> = { Bank: 0, Client: 0, Investor: 0 }

  for (const order of PERMUTATIONS) {
    const coalition: Player[] = []
    let previousValue = 0
    for (const player of order) {
      coalition.push(player)
      const value = coalitionValue(coalition, input)
      shapley[player] += value - previousValue
      previousValue = value
    }
  }
  for (const p of PLAYERS) shapley[p] /= PERMUTATIONS.length

  const total = PLAYERS.reduce((sum, p) => sum + shapley[p], 0)

  const fairShare: Record<Player, number> = { Bank: 0, Client: 0, Investor: 0 }
  for (const p of PLAYERS) fairShare[p] = total > 0 ? shapley[p] / total : 1 / 3

  const traditionalSplit = input.traditionalSplit ?? DEFAULT_TRADITIONAL_SPLIT

  const differences: Record<Player, number> = { Bank: 0, Client: 0, Investor: 0 }
  for (const p of PLAYERS) differences[p] = fairShare[p] - traditionalSplit[p]

  const maxDeviation = Math.max(...PLAYERS.map((p) => Math.abs(differences[p])))
  const flaggedForReview = maxDeviation > reviewThreshold

  const mostAffected = PLAYERS.reduce((a, b) =>
    Math.abs(differences[a]) >= Math.abs(differences[b]) ? a : b,
  )

  const explanation =
    'يقيم قسط المساهمة الحدية لكل طرف في القيمة، مع مراعاة المخاطر والمسؤولية ورأس المال المعرض. ' +
    `عبر جميع ترتيبات الانضمام الستة، يمنح توزيع شابلي الدقيق ${playerLabel('Bank')} ${pct(fairShare.Bank)} و${playerLabel('Client')} ${pct(fairShare.Client)} و${playerLabel('Investor')} ${pct(fairShare.Investor)} من مجمع العائد ${pct(1, 0)}. ` +
    `أكبر فجوة مقارنة بالتقسيم التقليدي لدى ${playerLabel(mostAffected)} بقيمة ${pct(maxDeviation)}، وهي ${flaggedForReview ? 'أعلى من' : 'ضمن'} حد المراجعة ${pct(reviewThreshold, 0)}${flaggedForReview ? '، لذلك يجب مراجعة هذا التوزيع قبل إصدار الشروط النهائية.' : '، لذلك تتسق الشروط المقترحة مع توزيع عادل للقيمة.'}`

  return {
    returnPool: returnPool(input),
    shapley,
    fairShare,
    traditionalSplit,
    differences,
    maxDeviation,
    threshold: reviewThreshold,
    flaggedForReview,
    explanation,
  }
}
