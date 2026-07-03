import { Activity, BellRing, FolderOpen, Radar, RefreshCcw, ShieldQuestion } from 'lucide-react'
import Badge, { rasedTone, severityTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import DataTable, { type Column } from '../components/DataTable'
import MetricCard from '../components/MetricCard'
import { DECLARED_OBSERVED, RASED_SIGNALS } from '../data/mockCases'
import { useApp } from '../state'

type ObservedRow = (typeof DECLARED_OBSERVED)[number]

export default function RasedMonitoringPage() {
  const { sim, navigate, toast } = useApp()

  const columns: Column<ObservedRow>[] = [
    { key: 'metric', header: 'Metric', render: (r) => <span className="font-semibold text-ink">{r.metric}</span> },
    { key: 'declared', header: 'Declared (simulation)', render: (r) => <span className="font-light">{r.declared}</span> },
    { key: 'observed', header: 'Observed (behaviour)', render: (r) => <span className="font-light">{r.observed}</span> },
    {
      key: 'match',
      header: 'Match',
      render: (r) => (
        <Badge tone={r.match ? 'success' : 'warning'} dot>
          {r.match ? 'Consistent' : 'Variance'}
        </Badge>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="anim-rise flex flex-wrap items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-navy">Rased (راصد) Monitoring</h1>
          <p className="text-sm font-light text-muted">
            {sim.customerName} · consistency before financing, behaviour after
          </p>
        </div>
        <Badge tone={rasedTone(sim.rased.status)} dot className="ml-auto px-3 py-1.5 text-sm">
          Status · {sim.rased.status}
        </Badge>
      </div>

      {/* Metrics */}
      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Consistency Score"
          value={`${sim.rased.consistency}/100`}
          icon={<Radar size={18} />}
          tone={rasedTone(sim.rased.status)}
          sub="Average across scenario responses"
        />
        <MetricCard
          label="Fraud Alert Level"
          value={sim.rased.status === 'Clear' ? 'None' : sim.rased.status === 'Watch' ? 'Elevated' : 'High'}
          icon={<BellRing size={18} />}
          tone={rasedTone(sim.rased.status)}
          sub="From contradiction detection"
        />
        <MetricCard
          label="Behavioral Match"
          value="91%"
          icon={<Activity size={18} />}
          tone="teal"
          sub="Declared pattern vs observed data"
        />
        <MetricCard
          label="Re-evaluation"
          value="Scheduled"
          icon={<RefreshCcw size={18} />}
          tone="info"
          sub="Next automatic check · 15 Jul 2026"
        />
      </div>

      {/* Declared vs observed */}
      <Card
        title="Declared vs observed"
        subtitle="Rased compares what the simulation suggested with what real behaviour shows"
        className="anim-rise"
        pad="p-3"
      >
        <DataTable columns={columns} rows={DECLARED_OBSERVED} rowKey={(r) => r.metric} />
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Signal timeline */}
        <Card title="Monitoring signals" subtitle="Most recent first" className="anim-rise">
          <ul className="space-y-0">
            {[...RASED_SIGNALS].reverse().map((signal, i, arr) => (
              <li key={signal.title} className="relative flex gap-3.5 pb-5 last:pb-0">
                {i < arr.length - 1 && <span className="absolute left-[5px] top-4 h-full w-px bg-line" />}
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-teal" />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-ink">{signal.title}</span>
                    <Badge tone={severityTone(signal.severity)}>{signal.severity}</Badge>
                  </span>
                  <span className="block text-xs font-light leading-relaxed text-muted">{signal.detail}</span>
                  <span className="block text-[11px] font-light text-muted/70">{signal.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Alert card */}
        <div className="space-y-4">
          <Card className="anim-slide-right border-gold/40 bg-gold-soft/70" pad="p-6">
            <div className="flex items-start gap-3.5">
              <span className="anim-pop flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-gold text-white">
                <ShieldQuestion size={20} />
              </span>
              <div>
                <p className="font-semibold text-ink">Possible Inconsistency Detected — Manual Review Recommended</p>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-muted">
                  Week-3 discretionary spending ran 9% above the declared pattern. This is within
                  tolerance for a Watch signal, but a short human check keeps the fingerprint
                  trustworthy.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => toast('Signal acknowledged. Monitoring continues (demo).', 'info')}
                  >
                    Acknowledge
                  </Button>
                  <Button size="sm" icon={<FolderOpen size={15} />} onClick={() => navigate('cases')}>
                    Open Case
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="anim-slide-right" pad="p-5">
            <p className="text-sm font-light leading-relaxed text-muted">
              <span className="font-semibold text-ink">How Rased works in this demo:</span> the
              pre-financing layer runs live on the simulation answers (consistency average +
              contradiction spread). The post-financing behavioural layer shown here uses mock
              statement data — in production it would ingest real transaction feeds.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
