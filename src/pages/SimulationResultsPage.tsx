import { ArrowRight, FileText, Gauge, Radar, Sparkles, TrendingUp } from 'lucide-react'
import Badge, { rasedTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import MetricCard from '../components/MetricCard'
import ProgressBar from '../components/ProgressBar'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'

export default function SimulationResultsPage() {
  const { sim, simIsLive, navigate } = useApp()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="anim-rise flex flex-wrap items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-navy">Simulation Results</h1>
          <p className="text-sm font-light text-muted">
            {sim.customerName} · SimuLend financial awareness assessment
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          {!simIsLive && (
            <Badge tone="info" dot>
              Showing default demo path
            </Badge>
          )}
          <Badge tone={rasedTone(sim.rased.status)} dot>
            Rased {sim.rased.status}
          </Badge>
        </div>
      </div>

      {/* Score + metrics */}
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Card hover className="anim-rise flex flex-col items-center justify-center py-8 text-center">
          <ScoreRing value={sim.score} size={170} stroke={13} label="Financial Awareness Score" />
          <Badge tone={riskTone(sim.riskLevel)} dot className="mt-4">
            {sim.riskLevel} risk
          </Badge>
        </Card>

        <div className="stagger grid gap-4 sm:grid-cols-2">
          <MetricCard
            label="Risk Level"
            value={sim.riskLevel}
            sub="Behaviour-based risk band"
            icon={<Gauge size={18} />}
            tone={riskTone(sim.riskLevel)}
          />
          <MetricCard
            label="Commitment Indicator"
            value={sim.commitment.label}
            sub={`${sim.commitment.value}/100 · repayment + consistency`}
            icon={<TrendingUp size={18} />}
            tone={sim.commitment.label === 'Strong' ? 'success' : sim.commitment.label === 'Moderate' ? 'warning' : 'danger'}
          />
          <MetricCard
            label="Rased Consistency"
            value={sim.rased.status}
            sub={`Consistency average ${sim.rased.consistency}/100`}
            icon={<Radar size={18} />}
            tone={rasedTone(sim.rased.status)}
          />
          <Card hover pad="p-5">
            <p className="text-[13px] font-light text-muted">Consistency signal</p>
            <div className="mt-3">
              <ProgressBar
                value={sim.rased.consistency}
                tone={sim.rased.status === 'Clear' ? 'teal' : sim.rased.status === 'Watch' ? 'gold' : 'danger'}
              />
            </div>
            <p className="mt-2.5 text-xs font-light leading-relaxed text-muted">{sim.rased.note}</p>
          </Card>
        </div>
      </div>

      {/* AI summary */}
      <Card className="anim-rise" pad="p-6">
        <div className="flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-mint text-teal-dark">
            <Sparkles size={18} />
          </span>
          <div>
            <p className="font-semibold text-ink">AI Summary</p>
            <p className="mt-1.5 max-w-3xl text-[15px] font-light leading-relaxed text-muted">
              {sim.summary}
            </p>
            <p className="mt-2 text-xs font-light text-muted/80">
              Generated with transparent rule-based logic in this demo.
            </p>
          </div>
        </div>
      </Card>

      {/* Strengths & improvements */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Strengths" subtitle="Highest-scoring behavioural dimensions" className="anim-rise">
          <ul className="space-y-4">
            {sim.strengths.map((s) => (
              <li key={s.dimension}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink">{s.label}</span>
                  <span className="font-semibold text-teal-dark">{s.score}/100</span>
                </div>
                <ProgressBar value={s.score} height="h-1.5" />
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Improvement Areas" subtitle="Where guided support adds the most value" className="anim-rise">
          <ul className="space-y-4">
            {sim.improvements.map((s) => (
              <li key={s.dimension}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink">{s.label}</span>
                  <span className="font-semibold text-gold">{s.score}/100</span>
                </div>
                <ProgressBar value={s.score} tone="gold" height="h-1.5" />
                <p className="mt-1.5 text-xs font-light leading-relaxed text-muted">{s.tip}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Actions */}
      <div className="anim-rise flex flex-wrap gap-3">
        <Button variant="secondary" icon={<FileText size={16} />} onClick={() => navigate('customer-report')}>
          Generate Customer Report
        </Button>
        <Button iconRight={<ArrowRight size={16} />} onClick={() => navigate('transaction')}>
          Continue to Transaction Input
        </Button>
      </div>
    </div>
  )
}
