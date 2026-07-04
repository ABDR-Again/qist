import { describe, expect, it } from 'vitest'
import {
  computeAwarenessScore,
  computeCommitment,
  computeRased,
  computeSimulationResult,
  riskLevelFromScore,
} from '../lib/simulend'
import { DEMO_SELECTION, SCENARIOS } from '../data/scenarios'
import type { OptionScores } from '../types'

const uniform = (v: number): OptionScores => ({
  awareness: v,
  budgeting: v,
  repaymentMindset: v,
  riskAwareness: v,
  consistency: v,
  commitment: v,
})

const demoSelection = DEMO_SELECTION.map((opt, i) => SCENARIOS[i].options[opt].scores)

describe('computeAwarenessScore', () => {
  it('stays within 0–100 at the extremes', () => {
    expect(computeAwarenessScore([uniform(0), uniform(0)])).toBe(0)
    expect(computeAwarenessScore([uniform(100), uniform(100)])).toBe(100)
  })

  it('stays within 0–100 for every single-option path in the scenario bank', () => {
    for (const scenario of SCENARIOS) {
      for (const option of scenario.options) {
        const score = computeAwarenessScore([option.scores])
        expect(score).toBeGreaterThanOrEqual(0)
        expect(score).toBeLessThanOrEqual(100)
      }
    }
  })

  it('scores the default demo path in the spec target band (82–84)', () => {
    const score = computeAwarenessScore(demoSelection)
    expect(score).toBeGreaterThanOrEqual(82)
    expect(score).toBeLessThanOrEqual(84)
  })
})

describe('riskLevelFromScore', () => {
  it('maps band boundaries per the spec', () => {
    expect(riskLevelFromScore(85)).toBe('Low')
    expect(riskLevelFromScore(84)).toBe('Moderate-Low')
    expect(riskLevelFromScore(70)).toBe('Moderate-Low')
    expect(riskLevelFromScore(69)).toBe('Moderate')
    expect(riskLevelFromScore(55)).toBe('Moderate')
    expect(riskLevelFromScore(54)).toBe('Moderate-High')
    expect(riskLevelFromScore(40)).toBe('Moderate-High')
    expect(riskLevelFromScore(39)).toBe('High')
  })

  it('scores >= 70 always map to Moderate-Low or Low', () => {
    for (let s = 70; s <= 100; s++) {
      expect(['Low', 'Moderate-Low']).toContain(riskLevelFromScore(s))
    }
  })
})

describe('computeCommitment', () => {
  it('labels 80+ Strong, 60–79 Moderate, below 60 Weak', () => {
    expect(computeCommitment([uniform(90)]).label).toBe('Strong')
    expect(computeCommitment([uniform(80)]).label).toBe('Strong')
    expect(computeCommitment([uniform(70)]).label).toBe('Moderate')
    expect(computeCommitment([uniform(50)]).label).toBe('Weak')
  })
})

describe('computeRased', () => {
  it('is Clear for consistent, high-consistency answers', () => {
    expect(computeRased([uniform(80), uniform(78), uniform(82)]).status).toBe('Clear')
  })

  it('is Watch for mid consistency', () => {
    expect(computeRased([uniform(60), uniform(58)]).status).toBe('Watch')
  })

  it('is Alert for low consistency', () => {
    expect(computeRased([uniform(30), uniform(35)]).status).toBe('Alert')
  })

  it('downgrades contradictory answer patterns even when the average is high', () => {
    // Consistency spread of 60 (> 40) triggers the contradiction check.
    const swingy = [uniform(95), { ...uniform(95), consistency: 35 }]
    const rased = computeRased(swingy)
    expect(rased.status).not.toBe('Clear')
  })
})

describe('computeSimulationResult', () => {
  it('assembles a full result for the demo path', () => {
    const result = computeSimulationResult(demoSelection, 'Ohtman saeed')
    expect(result.score).toBeGreaterThanOrEqual(82)
    expect(result.riskLevel).toBe('Moderate-Low')
    expect(result.commitment.label).toBe('Strong')
    expect(result.rased.status).toBe('Clear')
    expect(result.strengths).toHaveLength(3)
    expect(result.improvements).toHaveLength(2)
    expect(result.summary).toContain('Ohtman')
  })
})
