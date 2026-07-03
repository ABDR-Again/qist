import type { RasedStatus, Recommendation, RecommendationCheck, RiskLevel } from '../types'
import { DEFAULT_REVIEW_THRESHOLD } from './qist'
import { pct } from './format'

export interface RecommendationInput {
  score: number
  riskLevel: RiskLevel
  rasedStatus: RasedStatus
  maxDeviation: number // decimal
  threshold?: number // decimal, defaults to 0.12
}

/**
 * Decision rules (spec section 9.9), evaluated most-specific first:
 *
 * 1. Not Recommended        — score < 40 AND risk High AND Rased Alert
 * 2. Manual Review Required — deviation > threshold OR Rased Alert OR risk Moderate-High/High
 * 3. Approve                — score >= 75, risk Low/Moderate-Low, deviation <= threshold, Rased Clear
 * 4. Adjusted Terms         — (score 60–74 OR risk Moderate), deviation <= threshold, Rased Clear/Watch
 * 5. Fallback               — Manual Review Required (safe default)
 */
export function getRecommendation(input: RecommendationInput): Recommendation {
  const { score, riskLevel, rasedStatus, maxDeviation } = input
  const threshold = input.threshold ?? DEFAULT_REVIEW_THRESHOLD

  const deviationOk = maxDeviation <= threshold
  const riskLowBand = riskLevel === 'Low' || riskLevel === 'Moderate-Low'
  const riskHighBand = riskLevel === 'Moderate-High' || riskLevel === 'High'

  const checks: RecommendationCheck[] = [
    { label: 'Awareness score at or above 75', pass: score >= 75 },
    { label: 'Risk level within Low / Moderate-Low', pass: riskLowBand },
    { label: `Qist deviation at or below ${pct(threshold, 0)}`, pass: deviationOk },
    { label: 'Rased consistency status Clear', pass: rasedStatus === 'Clear' },
  ]

  // 1 — Not Recommended
  if (score < 40 && riskLevel === 'High' && rasedStatus === 'Alert') {
    return {
      decision: 'Not Recommended',
      checks,
      explanation:
        `The awareness score of ${score}/100 sits below the minimum threshold, the risk level is High, and Rased has raised a consistency alert. ` +
        `The combined profile does not currently support a responsible financing offer. A guided financial-education path is recommended before re-assessment.`,
    }
  }

  // 2 — Manual Review Required
  if (!deviationOk || rasedStatus === 'Alert' || riskHighBand) {
    const reasons: string[] = []
    if (!deviationOk)
      reasons.push(
        `the Qist fair-share deviation of ${pct(maxDeviation)} exceeds the ${pct(threshold, 0)} review threshold`,
      )
    if (rasedStatus === 'Alert') reasons.push('Rased has flagged a consistency alert')
    if (riskHighBand) reasons.push(`the risk level is assessed as ${riskLevel}`)
    return {
      decision: 'Manual Review Required',
      checks,
      explanation:
        `This case is routed to a credit officer because ${reasons.join(' and ')}. ` +
        `The customer profile itself may remain sound — the review protects both the customer and the bank by re-checking pricing, allocation and consistency before terms are issued.`,
    }
  }

  // 3 — Approve
  if (score >= 75 && riskLowBand && deviationOk && rasedStatus === 'Clear') {
    return {
      decision: 'Approve',
      checks,
      explanation:
        `The customer demonstrates strong repayment behaviour and income stability. ` +
        `Qist allocation is within acceptable deviation limits compared with the traditional split, supporting a fair and transparent approval recommendation.`,
    }
  }

  // 4 — Approve with Adjusted Terms
  if (
    ((score >= 60 && score <= 74) || riskLevel === 'Moderate') &&
    deviationOk &&
    (rasedStatus === 'Clear' || rasedStatus === 'Watch')
  ) {
    return {
      decision: 'Approve with Adjusted Terms',
      checks,
      explanation:
        `The awareness score of ${score}/100 and ${riskLevel} risk level support financing with adjusted terms — for example a smaller amount, shorter tenure or a stepped limit. ` +
        `Qist deviation of ${pct(maxDeviation)} is within the ${pct(threshold, 0)} threshold, so the proposed allocation remains fair.`,
    }
  }

  // 5 — Safe fallback
  return {
    decision: 'Manual Review Required',
    checks,
    explanation:
      `The profile does not cleanly match an automatic approval band (score ${score}/100, risk ${riskLevel}, Rased ${rasedStatus}). ` +
      `Routing to a credit officer for a short human check keeps the decision fair and explainable.`,
  }
}
