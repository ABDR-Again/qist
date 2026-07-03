import { describe, expect, it } from 'vitest'
import { computeQist, PLAYERS, returnPool } from '../lib/qist'
import type { QistInput } from '../types'

/** Spec defaults: PKR 1,000,000 · Bank 40 / Investor 60 · risk 0.16 · commitment 0.84 · 14.5% expected. */
const baseInput: QistInput = {
  financingAmount: 1_000_000,
  bankShare: 40,
  investorShare: 60,
  clientRisk: 0.16,
  clientCommitment: 0.84,
  expectedReturnRate: 14.5,
  realizedReturnRate: 0,
  traditionalSplit: { Bank: 0.4, Client: 0.35, Investor: 0.25 },
}

describe('returnPool', () => {
  it('uses the expected return when realized is 0', () => {
    expect(returnPool(baseInput)).toBeCloseTo(145_000, 6)
  })

  it('uses the realized return when it is positive', () => {
    expect(returnPool({ ...baseInput, realizedReturnRate: 10 })).toBeCloseTo(100_000, 6)
  })
})

describe('computeQist', () => {
  it('fair shares sum to ~1', () => {
    const q = computeQist(baseInput)
    const sum = PLAYERS.reduce((s, p) => s + q.fairShare[p], 0)
    expect(sum).toBeCloseTo(1, 9)
  })

  it('Shapley values satisfy efficiency (sum to the full return pool)', () => {
    const q = computeQist(baseInput)
    const sum = PLAYERS.reduce((s, p) => s + q.shapley[p], 0)
    expect(sum).toBeCloseTo(returnPool(baseInput), 6)
  })

  it('traditional split sums to 1', () => {
    const q = computeQist(baseInput)
    const sum = PLAYERS.reduce((s, p) => s + q.traditionalSplit[p], 0)
    expect(sum).toBeCloseTo(1, 9)
  })

  it('maxDeviation equals the largest |fairShare − traditional| across players', () => {
    const q = computeQist(baseInput)
    const manual = Math.max(...PLAYERS.map((p) => Math.abs(q.fairShare[p] - q.traditionalSplit[p])))
    expect(q.maxDeviation).toBeCloseTo(manual, 12)
  })

  it('flags the spec default (Bank 40 / Investor 60) — deviation above 12%', () => {
    const q = computeQist(baseInput)
    expect(q.maxDeviation).toBeGreaterThan(0.12)
    expect(q.flaggedForReview).toBe(true)
  })

  it('does not flag Bank 60 / Investor 40 — deviation within 12%', () => {
    const q = computeQist({ ...baseInput, bankShare: 60, investorShare: 40 })
    expect(q.maxDeviation).toBeLessThanOrEqual(0.12)
    expect(q.flaggedForReview).toBe(false)
  })

  it('respects a custom review threshold', () => {
    const strict = computeQist({ ...baseInput, bankShare: 60, investorShare: 40 }, 0.05)
    expect(strict.flaggedForReview).toBe(true)
    const loose = computeQist(baseInput, 0.2)
    expect(loose.flaggedForReview).toBe(false)
  })

  it('realized return overrides expected in the pool and allocations', () => {
    const q = computeQist({ ...baseInput, realizedReturnRate: 10 })
    expect(q.returnPool).toBeCloseTo(100_000, 6)
    const sum = PLAYERS.reduce((s, p) => s + q.shapley[p], 0)
    expect(sum).toBeCloseTo(100_000, 6)
  })
})
