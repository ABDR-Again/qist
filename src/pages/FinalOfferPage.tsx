import { BadgeCheck, Download, PhoneCall, Scale } from 'lucide-react'
import Badge, { decisionTone, rasedTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import { MOCK_CUSTOMER } from '../data/mockCases'
import { monthlyPayment, pct, pkr } from '../lib/format'
import { getRecommendation } from '../lib/recommendation'
import { PLAYERS } from '../lib/qist'
import { useApp } from '../state'

const CONDITIONS = [
  'Address verification (proof of residence) completed before disbursement.',
  'Six-month bank statement verified against declared income.',
  'Installments collected via auto-debit from the salary account.',
  'Rased behavioural monitoring remains active for the financing tenure.',
]

const NEXT_STEPS = [
  { title: 'Accept the proposal', text: 'Digitally sign in the customer app or at any branch.' },
  { title: 'Final verification', text: 'Outstanding documents are checked within one working day.' },
  { title: 'Disbursement', text: 'Funds are released to the registered account within 48 hours.' },
]

export default function FinalOfferPage() {
  const { sim, qist, qistInput, toast } = useApp()

  const tenure = MOCK_CUSTOMER.requestedTenureMonths
  const rate = qistInput.expectedReturnRate
  const installment = monthlyPayment(qistInput.financingAmount, rate, tenure)

  const rec = getRecommendation({
    score: sim.score,
    riskLevel: sim.riskLevel,
    rasedStatus: sim.rased.status,
    maxDeviation: qist.maxDeviation,
    threshold: qist.threshold,
  })

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Letterhead */}
      <Card className="anim-rise" pad="p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-control bg-teal text-white">
              <Scale size={20} />
            </span>
            <div>
              <p className="text-lg font-semibold text-navy">SimuLend + Qist</p>
              <p className="text-xs font-light text-muted">Fair Financing Proposal</p>
            </div>
          </div>
          <div className="text-right text-xs font-light text-muted">
            <p>Reference · OFFER/CASE-2101/2026</p>
            <p>Date · 03 Jul 2026</p>
            <p>Valid for · 14 days</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div>
            <p className="text-sm font-light text-muted">Prepared for</p>
            <p className="text-xl font-semibold text-ink">{MOCK_CUSTOMER.name}</p>
            <p className="text-xs font-light text-muted">
              {MOCK_CUSTOMER.id} · {MOCK_CUSTOMER.segment} · {MOCK_CUSTOMER.location}
            </p>
          </div>
          <Badge tone={decisionTone(rec.decision)} dot className="ml-auto px-3 py-1.5 text-sm">
            {rec.decision}
          </Badge>
        </div>

        {/* Key terms */}
        <div className="stagger mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Approved amount', value: pkr(qistInput.financingAmount) },
            { label: 'Tenure', value: `${tenure} months` },
            { label: 'Profit rate', value: `${rate}% p.a.` },
            { label: 'Monthly installment', value: `${pkr(installment)} / month` },
          ].map((t) => (
            <div
              key={t.label}
              className="rounded-control border border-line bg-page p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-mint/50"
            >
              <p className="text-xs font-light text-muted">{t.label}</p>
              <p className="mt-1 text-lg font-semibold text-navy">{t.value}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Fairness summary */}
      <Card title="Qist fairness summary" subtitle="How the value of this deal is shared" className="anim-rise">
        <div className="grid gap-3 sm:grid-cols-3">
          {PLAYERS.map((p) => (
            <div key={p} className="rounded-control border border-line bg-page p-4 text-center">
              <p className="text-xs font-light text-muted">{p}</p>
              <p className="mt-1 text-2xl font-semibold text-teal-dark">{pct(qist.fairShare[p])}</p>
              <p className="text-[11px] font-light text-muted">vs {pct(qist.traditionalSplit[p], 0)} traditional</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Badge tone={qist.flaggedForReview ? 'warning' : 'success'} dot>
            Deviation {pct(qist.maxDeviation)} · {qist.flaggedForReview ? 'reviewed by a credit officer' : 'within threshold'}
          </Badge>
          <Badge tone={riskTone(sim.riskLevel)} dot>
            {sim.riskLevel} risk
          </Badge>
          <Badge tone={rasedTone(sim.rased.status)} dot>
            Rased {sim.rased.status}
          </Badge>
          <Badge tone="teal" dot>
            Awareness {sim.score}/100
          </Badge>
        </div>
      </Card>

      {/* Decision explanation */}
      <Card title="Why this decision" className="anim-rise">
        <p className="text-[15px] font-light leading-relaxed text-muted">{rec.explanation}</p>
      </Card>

      {/* Conditions + next steps */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="Conditions of this offer" className="anim-rise">
          <ul className="space-y-2.5">
            {CONDITIONS.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-ink">
                <BadgeCheck size={16} className="mt-0.5 shrink-0 text-teal" />
                {c}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="What happens next" className="anim-rise">
          <ol className="space-y-4">
            {NEXT_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{s.title}</span>
                  <span className="block text-xs font-light leading-relaxed text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* Actions */}
      <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="min-w-52 flex-1 text-sm font-light leading-relaxed text-teal-dark">
            Ready to proceed? Accepting starts final verification — nothing is disbursed until all
            conditions above are met.
          </p>
          <Button icon={<BadgeCheck size={16} />} onClick={() => toast('Proposal accepted — verification started (demo).')}>
            Accept Proposal
          </Button>
          <Button
            variant="secondary"
            icon={<PhoneCall size={16} />}
            onClick={() => toast('Callback requested — an advisor will reach out (demo).', 'info')}
          >
            Request Callback
          </Button>
          <Button
            variant="ghost"
            icon={<Download size={16} />}
            onClick={() => toast('Offer letter ready for download in demo mode.', 'info')}
          >
            Download Offer
          </Button>
        </div>
      </Card>

      <p className="px-2 text-[11px] font-light leading-relaxed text-muted">
        Important notes: this is a demonstration document generated by the SimuLend + Qist MVP.
        Figures use simplified prototype formulas (amortised installment, Shapley-based sharing)
        and do not constitute a binding financing offer, Shariah ruling or credit decision.
      </p>
    </div>
  )
}
