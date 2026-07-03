import { useMemo, useState } from 'react'
import { AlertTriangle, Loader2, Scale, Zap } from 'lucide-react'
import Badge, { rasedTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'
import { pct } from '../lib/format'
import type { Player } from '../types'

export default function TransactionInputPage() {
  const { sim, qistInput, runQist, state } = useApp()

  const [amount, setAmount] = useState(qistInput.financingAmount)
  const [bankShare, setBankShare] = useState(qistInput.bankShare)
  const [investorShare, setInvestorShare] = useState(qistInput.investorShare)
  const [clientRisk, setClientRisk] = useState(qistInput.clientRisk)
  const [clientCommitment, setClientCommitment] = useState(qistInput.clientCommitment)
  const [expectedReturn, setExpectedReturn] = useState(qistInput.expectedReturnRate)
  const [realizedReturn, setRealizedReturn] = useState(qistInput.realizedReturnRate ?? 0)
  const [tradBank, setTradBank] = useState(qistInput.traditionalSplit.Bank * 100)
  const [tradClient, setTradClient] = useState(qistInput.traditionalSplit.Client * 100)
  const [tradInvestor, setTradInvestor] = useState(qistInput.traditionalSplit.Investor * 100)
  const [computing, setComputing] = useState(false)

  /* Validation (spec section 9.6) */
  const errors = useMemo(() => {
    const list: string[] = []
    if (Math.abs(bankShare + investorShare - 100) > 0.001)
      list.push('Bank share + Investor share must equal 100.')
    if (!(amount > 0)) list.push('Financing amount must be greater than 0.')
    if (realizedReturn === 0 && !(expectedReturn > 0))
      list.push('Expected return must be greater than 0 when realized return is 0.')
    if (clientRisk < 0.1 || clientRisk > 0.9) list.push('Client risk must be between 0.1 and 0.9.')
    if (clientCommitment < 0.3 || clientCommitment > 1)
      list.push('Client commitment must be between 0.3 and 1.0.')
    if (Math.abs(tradBank + tradClient + tradInvestor - 100) > 0.001)
      list.push('Traditional split must sum to 100.')
    return list
  }, [amount, bankShare, investorShare, clientRisk, clientCommitment, expectedReturn, realizedReturn, tradBank, tradClient, tradInvestor])

  const valid = errors.length === 0

  const submit = () => {
    if (!valid || computing) return
    setComputing(true)
    // Short staged delay so the "computing coalitions" moment reads on screen.
    window.setTimeout(() => {
      const traditionalSplit: Record<Player, number> = {
        Bank: tradBank / 100,
        Client: tradClient / 100,
        Investor: tradInvestor / 100,
      }
      runQist({
        financingAmount: amount,
        bankShare,
        investorShare,
        clientRisk,
        clientCommitment,
        expectedReturnRate: expectedReturn,
        realizedReturnRate: realizedReturn,
        traditionalSplit,
      })
    }, 900)
  }

  const inputClass =
    'w-full rounded-control border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-all duration-200 focus:border-teal/60 focus:ring-2 focus:ring-teal/15'

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
      {/* Left: form */}
      <div className="space-y-5">
        <Card className="anim-rise" pad="p-6">
          <h1 className="text-xl font-semibold text-navy">Transaction Input</h1>
          <p className="mt-1 text-sm font-light text-muted">
            Enter the deal parameters before running the Qist fairness engine. Risk and commitment
            are pre-filled from the SimuLend result.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-ink">Financing amount (PKR)</label>
              <input
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Bank share %</label>
              <input
                type="number"
                min={0}
                max={100}
                value={bankShare}
                onChange={(e) => setBankShare(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center justify-between text-sm font-semibold text-ink">
                Investor share %
                <button
                  type="button"
                  onClick={() => setInvestorShare(Math.max(0, 100 - bankShare))}
                  className="text-xs font-semibold text-teal transition-colors hover:text-teal-dark"
                >
                  Balance to 100%
                </button>
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={investorShare}
                onChange={(e) => setInvestorShare(Number(e.target.value))}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 flex justify-between text-sm font-semibold text-ink">
                Client risk <span className="text-teal-dark">{clientRisk.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.01}
                value={clientRisk}
                onChange={(e) => setClientRisk(Number(e.target.value))}
                className="w-full"
              />
              <p className="mt-1 text-xs font-light text-muted">
                Derived from awareness score {sim.score} · range 0.1–0.9
              </p>
            </div>
            <div>
              <label className="mb-1.5 flex justify-between text-sm font-semibold text-ink">
                Client commitment <span className="text-teal-dark">{clientCommitment.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.3}
                max={1}
                step={0.01}
                value={clientCommitment}
                onChange={(e) => setClientCommitment(Number(e.target.value))}
                className="w-full"
              />
              <p className="mt-1 text-xs font-light text-muted">
                Derived from commitment indicator {sim.commitment.value} · range 0.3–1.0
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Expected return %</label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Realized return %</label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={realizedReturn}
                onChange={(e) => setRealizedReturn(Number(e.target.value))}
                className={inputClass}
              />
              <p className="mt-1 text-xs font-light text-muted">0 = pre-deal → expected return is used</p>
            </div>
          </div>

          {/* Traditional split */}
          <div className="mt-6 border-t border-line pt-5">
            <p className="text-sm font-semibold text-ink">Traditional split defaults</p>
            <p className="text-xs font-light text-muted">
              The reference allocation Qist compares against (Bank 40 · Client 35 · Investor 25).
            </p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                { label: 'Bank %', value: tradBank, set: setTradBank },
                { label: 'Client %', value: tradClient, set: setTradClient },
                { label: 'Investor %', value: tradInvestor, set: setTradInvestor },
              ].map((f) => (
                <div key={f.label}>
                  <label className="mb-1.5 block text-xs font-semibold text-muted">{f.label}</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={f.value}
                    onChange={(e) => f.set(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Validation summary */}
          {errors.length > 0 && (
            <div className="anim-fade mt-5 rounded-control border border-danger/30 bg-danger-soft p-4">
              <p className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-danger">
                <AlertTriangle size={15} /> Please fix before running Qist
              </p>
              <ul className="list-inside list-disc space-y-1 text-xs font-light text-danger">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              disabled={!valid || computing}
              onClick={submit}
              icon={computing ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
            >
              {computing ? 'Computing coalitions…' : 'Run Qist Engine'}
            </Button>
            <p className="text-xs font-light text-muted">
              Review threshold · {pct(state.reviewThreshold, 0)} (configurable in Settings)
            </p>
          </div>
        </Card>

        <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-5">
          <p className="text-sm font-light leading-relaxed text-teal-dark">
            <span className="font-semibold">Demo tip:</span> the spec defaults (Bank 40 / Investor
            60) produce a deviation above the review threshold — useful for showing the flag. Try
            Bank 60 / Investor 40 to see an in-threshold, approvable allocation.
          </p>
        </Card>
      </div>

      {/* Right: customer summary */}
      <div className="space-y-5">
        <Card title="Customer summary" subtitle="From the SimuLend assessment" className="anim-slide-right" pad="p-6">
          <div className="flex items-center gap-5">
            <ScoreRing value={sim.score} size={100} stroke={9} label="Score" />
            <div className="space-y-2">
              <p className="font-semibold text-ink">{sim.customerName}</p>
              <Badge tone={riskTone(sim.riskLevel)} dot>
                {sim.riskLevel} risk
              </Badge>
              <div>
                <Badge tone={rasedTone(sim.rased.status)} dot>
                  Rased {sim.rased.status}
                </Badge>
              </div>
            </div>
          </div>
          <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="font-light text-muted">Commitment</dt>
              <dd className="font-semibold text-ink">
                {sim.commitment.label} · {sim.commitment.value}/100
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-light text-muted">Derived client risk</dt>
              <dd className="font-semibold text-ink">{clientRisk.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-light text-muted">Derived commitment</dt>
              <dd className="font-semibold text-ink">{clientCommitment.toFixed(2)}</dd>
            </div>
          </dl>
        </Card>

        <Card className="anim-slide-right" pad="p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-sky-soft text-info">
              <Scale size={18} />
            </span>
            <p className="text-sm font-light leading-relaxed text-muted">
              Qist will evaluate all six coalition orders of Bank, Client and Investor, and compare
              the exact Shapley allocation against the traditional split.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
