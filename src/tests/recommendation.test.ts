import { describe, expect, it } from 'vitest'
import { getRecommendation } from '../lib/recommendation'

describe('getRecommendation', () => {
  it('approves a strong, in-threshold, clear profile (spec case)', () => {
    const rec = getRecommendation({
      score: 82,
      riskLevel: 'Moderate-Low',
      rasedStatus: 'Clear',
      maxDeviation: 0.08,
    })
    expect(rec.decision).toBe('Approve')
    expect(rec.explanation).toContain('strong repayment behaviour and income stability')
    expect(rec.checks.every((c) => c.pass)).toBe(true)
  })

  it('routes to manual review when deviation exceeds the threshold (spec case)', () => {
    const rec = getRecommendation({
      score: 82,
      riskLevel: 'Moderate-Low',
      rasedStatus: 'Clear',
      maxDeviation: 0.15,
    })
    expect(rec.decision).toBe('Manual Review Required')
  })

  it('does not recommend a low-score, high-risk, Rased-alert profile (spec case)', () => {
    const rec = getRecommendation({
      score: 30,
      riskLevel: 'High',
      rasedStatus: 'Alert',
      maxDeviation: 0.05,
    })
    expect(rec.decision).toBe('Not Recommended')
  })

  it('offers adjusted terms for a moderate profile within threshold', () => {
    const rec = getRecommendation({
      score: 68,
      riskLevel: 'Moderate',
      rasedStatus: 'Watch',
      maxDeviation: 0.08,
    })
    expect(rec.decision).toBe('Approve with Adjusted Terms')
  })

  it('routes a Rased alert to manual review even when everything else is clean', () => {
    const rec = getRecommendation({
      score: 82,
      riskLevel: 'Moderate-Low',
      rasedStatus: 'Alert',
      maxDeviation: 0.05,
    })
    expect(rec.decision).toBe('Manual Review Required')
  })

  it('respects a custom threshold', () => {
    const rec = getRecommendation({
      score: 82,
      riskLevel: 'Moderate-Low',
      rasedStatus: 'Clear',
      maxDeviation: 0.15,
      threshold: 0.2,
    })
    expect(rec.decision).toBe('Approve')
  })
})
