import type { Player, QistInput, QistResult } from '../types'
import { pct } from './format'

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */
export const PLAYERS: Player[] = ['Bank', 'Client', 'Investor']

export const DEFAULT_TRADITIONAL_SPLIT: Record<Player, number> = {
  Bank: 0.4,
  Client: 0.35,
  Investor: 0.25,
}

export const DEFAULT_REVIEW_THRESHOLD = 0.12

/** Treasury/base yield the Bank + Investor coalition can earn without a borrower. */
export const BASE_YIELD = 0.02

/** All 6 arrival orders for 3 players — exact Shapley, no sampling. */
const PERMUTATIONS: Player[][] = [
  ['Bank', 'Client', 'Investor'],
  ['Bank', 'Investor', 'Client'],
  ['Client', 'Bank', 'Investor'],
  ['Client', 'Investor', 'Bank'],
  ['Investor', 'Bank', 'Client'],
  ['Investor', 'Client', 'Bank'],
]

/* ------------------------------------------------------------------ */
/* Value function                                                      */
/* ------------------------------------------------------------------ */

/** Return pool R: realized return if provided (> 0), otherwise expected return. */
export function returnPool(input: QistInput): number {
  const rate =
    input.realizedReturnRate && input.realizedReturnRate > 0
      ? input.realizedReturnRate
      : input.expectedReturnRate
  return (input.financingAmount * rate) / 100
}

/**
 * Characteristic (coalition value) function.
 *
 * - Empty / single-party coalitions create no value: 0
 * - Bank + Investor: capital without a borrower → redeploy at base yield
 * - Bank + Client: bank-funded-only deal, capped by bank capital share,
 *   discounted for losing investor risk absorption
 * - Client + Investor: direct financing without bank intermediation/servicing
 * - Full coalition: the entire return pool R
 */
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

/* ------------------------------------------------------------------ */
/* Shapley computation                                                 */
/* ------------------------------------------------------------------ */
export function computeQist(
  input: QistInput,
  reviewThreshold: number = DEFAULT_REVIEW_THRESHOLD,
): QistResult {
  const shapley: Record<Player, number> = { Bank: 0, Client: 0, Investor: 0 }

  // Walk every permutation, adding each player's marginal contribution.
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

  // Normalise into fair shares (guard against a zero-value deal).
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
    `Qist evaluates each party's marginal contribution to value, adjusted for risk, responsibility, and capital at stake. ` +
    `Across all six arrival orders, the exact Shapley allocation gives Bank ${pct(fairShare.Bank)}, Client ${pct(fairShare.Client)} and Investor ${pct(fairShare.Investor)} of the ${pct(1, 0)} return pool. ` +
    `The largest gap versus the traditional split sits with the ${mostAffected} at ${pct(maxDeviation)}, which is ${flaggedForReview ? 'above' : 'within'} the ${pct(reviewThreshold, 0)} review threshold${flaggedForReview ? ' — this allocation should be reviewed before final terms are issued.' : ' — the proposed terms are consistent with a fair distribution of value.'}`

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
