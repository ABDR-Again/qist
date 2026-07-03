import {
  ArrowRight,
  Brain,
  Gauge,
  MessageSquareText,
  PlayCircle,
  Radar,
  Scale,
} from 'lucide-react'
import Badge, { rasedTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'
import { pct } from '../lib/format'
import { PLAYERS } from '../lib/qist'

const WORKFLOW = ['Simulation', 'Score', 'Transaction Input', 'Qist Calculation', 'Decision Dashboard']

const FEATURES = [
  {
    icon: Brain,
    title: 'Financial Awareness',
    text: 'Seven realistic scenarios turn decision-making into a measurable score — no credit history required.',
  },
  {
    icon: Scale,
    title: 'Qist Fair Share',
    text: 'An exact Shapley calculation shows what each party truly contributes, versus the traditional split.',
  },
  {
    icon: Radar,
    title: 'Rased Monitoring',
    text: 'Consistency checks before financing, behavioural monitoring after — contradictions get flagged.',
  },
  {
    icon: MessageSquareText,
    title: 'Explainable Recommendations',
    text: 'Every decision comes with plain-language reasoning the employee and the customer can both read.',
  },
]

export default function HomePage() {
  const { navigate, sim, qist } = useApp()

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="anim-rise">
          <Badge tone="teal" dot className="mb-4">
            SimuLend + Qist · Demo MVP
          </Badge>
          <h1 className="text-4xl font-semibold leading-tight text-navy sm:text-[44px]">
            Fair, Transparent
            <br />
            Financing Decisions
          </h1>
          <p className="mt-4 max-w-xl text-[15px] font-light leading-relaxed text-muted">
            SimuLend measures a customer's financial awareness through interactive scenarios, and
            the Qist fairness engine checks that the value split between Bank, Client and Investor
            matches each party's real contribution. Together they turn a financing decision into
            something explainable.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" icon={<PlayCircle size={18} />} onClick={() => navigate('sim-intro')}>
              Start Simulation
            </Button>
            <Button
              size="lg"
              variant="secondary"
              icon={<Gauge size={18} />}
              onClick={() => navigate('dashboard')}
            >
              Open Employee Dashboard
            </Button>
          </div>
        </div>

        {/* Dashboard preview */}
        <Card hover className="anim-slide-right" pad="p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-ink">Live decision preview</p>
            <Badge tone={rasedTone(sim.rased.status)} dot>
              Rased {sim.rased.status}
            </Badge>
          </div>
          <div className="mt-4 flex items-center gap-5">
            <ScoreRing value={sim.score} size={108} stroke={9} label="Awareness" />
            <div className="space-y-2 text-sm">
              <p className="font-semibold text-ink">{sim.customerName}</p>
              <Badge tone={riskTone(sim.riskLevel)} dot>
                {sim.riskLevel} risk
              </Badge>
              <p className="font-light text-muted">Commitment · {sim.commitment.label}</p>
            </div>
          </div>
          <div className="mt-5 border-t border-line pt-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
              Qist fair share allocation
            </p>
            <div className="space-y-2.5">
              {PLAYERS.map((p) => (
                <div key={p}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-light text-muted">{p}</span>
                    <span className="font-semibold text-ink">{pct(qist.fairShare[p])}</span>
                  </div>
                  <ProgressBar value={qist.fairShare[p] * 100} height="h-1.5" />
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="font-light text-muted">Max deviation vs traditional split</span>
              <Badge tone={qist.flaggedForReview ? 'danger' : 'success'} dot>
                {pct(qist.maxDeviation)}
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Workflow strip */}
      <Card pad="p-6">
        <p className="mb-5 text-sm font-semibold text-ink">One workflow, end to end</p>
        <ol className="stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {WORKFLOW.map((step, i) => (
            <li key={step} className="group relative flex items-center gap-3 rounded-control border border-line bg-page px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-mint/60">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white transition-transform duration-200 group-hover:scale-110">
                {i + 1}
              </span>
              <span className="text-sm font-semibold text-ink">{step}</span>
              {i < WORKFLOW.length - 1 && (
                <ArrowRight
                  size={14}
                  className="absolute -right-2.5 top-1/2 hidden -translate-y-1/2 text-muted/60 lg:block"
                />
              )}
            </li>
          ))}
        </ol>
      </Card>

      {/* Feature cards */}
      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => {
          const Icon = f.icon
          return (
            <Card key={f.title} hover pad="p-5">
              <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-control bg-mint text-teal-dark">
                <Icon size={19} />
              </span>
              <p className="font-semibold text-ink">{f.title}</p>
              <p className="mt-1.5 text-sm font-light leading-relaxed text-muted">{f.text}</p>
            </Card>
          )
        })}
      </div>

      {/* Product message */}
      <Card pad="p-6" className="border-teal/25 bg-mint/50">
        <p className="text-[15px] font-light leading-relaxed text-teal-dark">
          <span className="font-semibold">SimuLend does not only evaluate the customer.</span> It
          helps the bank design a fair, transparent, and explainable financing decision. Qist adds
          a Shapley-based fairness layer that compares the transaction against traditional split
          assumptions and flags cases needing review.
        </p>
      </Card>
    </div>
  )
}
