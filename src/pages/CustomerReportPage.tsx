import { CalendarDays, Download, Lightbulb, PhoneCall, PiggyBank, Target } from 'lucide-react'
import Badge, { riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'
import { pkr } from '../lib/format'

const ROADMAP = [
  {
    horizon: '3 months',
    icon: Target,
    text: 'Build a one-month expense buffer and keep every installment on time to strengthen the fingerprint.',
  },
  {
    horizon: '6 months',
    icon: PiggyBank,
    text: 'Grow the emergency fund to two months of income — this typically lifts the awareness score into the Low-risk band.',
  },
  {
    horizon: '12 months',
    icon: CalendarDays,
    text: 'With a clean Rased record, unlock higher limits, better rates and investment advisory products.',
  },
]

export default function CustomerReportPage() {
  const { sim, toast } = useApp()

  // Rule-based eligibility: score-scaled and rounded to the nearest PKR 50,000.
  const eligibility = Math.round((sim.score * 12000) / 50000) * 50000

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Header */}
      <Card className="anim-rise" pad="p-7">
        <div className="flex flex-wrap items-center gap-6">
          <ScoreRing value={sim.score} size={140} stroke={11} label="Financial Awareness Score" />
          <div className="min-w-0 flex-1">
            <Badge tone="teal" dot className="mb-2">
              Personal financial report
            </Badge>
            <h1 className="text-2xl font-semibold text-navy">
              {sim.customerName}, here's what your decisions say about you
            </h1>
            <p className="mt-2 text-[15px] font-light leading-relaxed text-muted">{sim.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone={riskTone(sim.riskLevel)} dot>
                {sim.riskLevel} risk
              </Badge>
              <Badge tone={sim.commitment.label === 'Strong' ? 'success' : 'warning'} dot>
                {sim.commitment.label} commitment
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Strengths & improvements */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="Your Strengths" className="anim-rise">
          <ul className="space-y-4">
            {sim.strengths.map((s) => (
              <li key={s.dimension}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-semibold text-ink">{s.label}</span>
                  <span className="font-semibold text-teal-dark">{s.score}/100</span>
                </div>
                <ProgressBar value={s.score} height="h-1.5" />
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Areas to Improve" className="anim-rise">
          <ul className="space-y-4">
            {sim.improvements.map((s) => (
              <li key={s.dimension}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-semibold text-ink">{s.label}</span>
                  <span className="font-semibold text-gold">{s.score}/100</span>
                </div>
                <ProgressBar value={s.score} tone="gold" height="h-1.5" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Actionable tips */}
      <Card title="Actionable Tips" subtitle="Small habits with an outsized effect on your score" className="anim-rise">
        <ul className="stagger grid gap-3 sm:grid-cols-2">
          {sim.improvements.map((s) => (
            <li key={s.dimension} className="flex items-start gap-3 rounded-control border border-line bg-page p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-gold-soft text-gold">
                <Lightbulb size={16} />
              </span>
              <span className="text-sm font-light leading-relaxed text-ink">{s.tip}</span>
            </li>
          ))}
          <li className="flex items-start gap-3 rounded-control border border-line bg-page p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-mint text-teal-dark">
              <Lightbulb size={16} />
            </span>
            <span className="text-sm font-light leading-relaxed text-ink">
              Keep answering honestly — the fingerprint works best when it reflects real behaviour.
            </span>
          </li>
        </ul>
      </Card>

      {/* Roadmap */}
      <Card title="Financial Roadmap" subtitle="Where consistent habits can take you" className="anim-rise">
        <div className="stagger grid gap-3 sm:grid-cols-3">
          {ROADMAP.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.horizon}
                className="rounded-control border border-line bg-page p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-mint/50"
              >
                <span className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-control bg-white text-teal shadow-card">
                  <Icon size={17} />
                </span>
                <p className="text-sm font-semibold text-ink">{step.horizon}</p>
                <p className="mt-1 text-xs font-light leading-relaxed text-muted">{step.text}</p>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Eligibility */}
      <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-teal-dark">Suggested financing eligibility</p>
            <p className="mt-1 text-3xl font-semibold text-navy">up to {pkr(eligibility)}</p>
            <p className="mt-1 text-xs font-light text-muted">
              Indicative only — based on your current awareness score of {sim.score}/100. Final
              terms depend on the full Qist review.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              icon={<Download size={16} />}
              onClick={() => toast('Report ready for download in demo mode.')}
            >
              Download PDF
            </Button>
            <Button
              variant="secondary"
              icon={<PhoneCall size={16} />}
              onClick={() => toast('An advisor will call you within one working day (demo).', 'info')}
            >
              Book Advisor Call
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
