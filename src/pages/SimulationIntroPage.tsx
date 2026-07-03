import {
  Brain,
  CheckCircle2,
  Clock,
  ListChecks,
  Lock,
  MessageSquareText,
  PlayCircle,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../state'

const MEASURES = [
  { icon: Brain, label: 'Financial Awareness', text: 'How money decisions are reasoned through' },
  { icon: ShieldCheck, label: 'Risk Level', text: 'A behaviour-based risk band, not a history check' },
  { icon: Sparkles, label: 'AI Summary', text: 'A plain-language profile of decision patterns' },
  { icon: Scale, label: 'Fairness Support', text: 'Inputs that let Qist allocate value fairly' },
]

const EXPECT_STEPS = [
  { title: 'Answer Scenarios', text: 'Seven short, realistic situations — pick what you would most likely do.' },
  { title: 'AI Analysis', text: 'Responses are scored across six behavioural dimensions.' },
  { title: 'View Results', text: 'A clear score, risk level and personalised summary.' },
]

const EXAMPLE_OUTCOMES = ['Financial Awareness Score', 'Risk Level', 'AI Summary', 'Fairness Support']

export default function SimulationIntroPage() {
  const { navigate, resetSimulation, toast } = useApp()

  const start = () => {
    resetSimulation()
    navigate('simulation')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* Left column */}
      <div className="space-y-6">
        <Card className="anim-rise" pad="p-7">
          <Badge tone="teal" dot className="mb-4">
            Step 1 of the workflow
          </Badge>
          <h1 className="text-3xl font-semibold text-navy">Customer Financial Simulation</h1>
          <p className="mt-3 max-w-2xl text-[15px] font-light leading-relaxed text-muted">
            This simulation uses realistic financial scenarios to understand how you make money
            decisions. There are no right or wrong answers — the system measures likely financial
            behaviour, and the result helps design fairer financing terms.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Badge tone="info" className="px-3 py-1.5">
              <Clock size={13} /> Estimated time · 8–10 minutes
            </Badge>
            <Badge tone="info" className="px-3 py-1.5">
              <ListChecks size={13} /> Scenarios · 7
            </Badge>
            <Badge tone="navy" className="px-3 py-1.5">
              <Lock size={13} /> Private &amp; Confidential
            </Badge>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" icon={<PlayCircle size={18} />} onClick={start}>
              Start Assessment
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() =>
                toast('SimuLend scores reasoning across 6 dimensions — details below.', 'info')
              }
            >
              Learn More
            </Button>
          </div>
        </Card>

        <Card title="What this simulation measures" className="anim-rise" pad="p-6">
          <div className="stagger grid gap-3 sm:grid-cols-2">
            {MEASURES.map((m) => {
              const Icon = m.icon
              return (
                <div
                  key={m.label}
                  className="flex items-start gap-3 rounded-control border border-line bg-page p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-mint/50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-white text-teal shadow-card">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{m.label}</span>
                    <span className="block text-xs font-light leading-relaxed text-muted">{m.text}</span>
                  </span>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-5">
          <p className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-teal-dark">
            <Lock size={16} className="mt-0.5 shrink-0" />
            All responses are encrypted and used only to generate insights. We never share your
            data with third parties.
          </p>
        </Card>
      </div>

      {/* Right column */}
      <div className="space-y-6">
        <Card title="What to Expect" className="anim-slide-right" pad="p-6">
          <ol className="space-y-0">
            {EXPECT_STEPS.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < EXPECT_STEPS.length - 1 && (
                  <span className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-line" />
                )}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{step.title}</span>
                  <span className="block text-xs font-light leading-relaxed text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Card>

        <Card title="Example outcomes" subtitle="What the result screen will include" className="anim-slide-right" pad="p-6">
          <ul className="space-y-2.5">
            {EXAMPLE_OUTCOMES.map((o) => (
              <li key={o} className="flex items-center gap-2.5 text-sm font-light text-ink">
                <CheckCircle2 size={16} className="shrink-0 text-teal" />
                {o}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-xs font-light leading-relaxed text-muted">
            <MessageSquareText size={14} className="mt-0.5 shrink-0 text-teal" />
            The summary is generated with transparent, rule-based logic in this demo — the
            production system would use a supervised model with the same explainability contract.
          </p>
        </Card>
      </div>
    </div>
  )
}
