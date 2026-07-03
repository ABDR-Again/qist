import { Activity, BarChart3, Gauge, Radar, Scale, Users } from 'lucide-react'
import Badge, { riskTone, severityTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import DataTable, { type Column } from '../components/DataTable'
import MetricCard from '../components/MetricCard'
import ProgressBar from '../components/ProgressBar'
import { ALERTS, ANALYTICS } from '../data/mockCases'
import { pct } from '../lib/format'
import { useApp } from '../state'
import type { RiskLevel } from '../types'

type RiskRow = (typeof ANALYTICS.byRiskLevel)[number]

/* Build an SVG polyline for the awareness trend. */
function trendPoints(values: number[], width: number, height: number, pad: number): string {
  const min = Math.min(...values) - 4
  const max = Math.max(...values) + 4
  return values
    .map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (width - pad * 2)
      const y = height - pad - ((v - min) / (max - min)) * (height - pad * 2)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
}

export default function ReportsAnalyticsPage() {
  const { toast } = useApp()
  const maxApprovals = Math.max(...ANALYTICS.approvalsByMonth.map((m) => m.value))

  /* Donut geometry */
  const donutR = 52
  const donutC = 2 * Math.PI * donutR
  let donutOffset = 0
  const donutTotal = ANALYTICS.deviationDistribution.reduce((s, d) => s + d.value, 0)

  const riskColumns: Column<RiskRow>[] = [
    { key: 'risk', header: 'Risk Level', render: (r) => <Badge tone={riskTone(r.risk as RiskLevel)} dot>{r.risk}</Badge> },
    { key: 'cases', header: 'Cases', align: 'center', render: (r) => <span className="font-semibold">{r.cases}</span> },
    { key: 'avg', header: 'Avg Score', align: 'center', render: (r) => <span className="font-light">{r.avgScore}</span> },
    {
      key: 'approval',
      header: 'Approval Rate',
      align: 'right',
      render: (r) => <span className="font-semibold text-teal-dark">{pct(r.approval, 0)}</span>,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Metric cards */}
      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard label="Avg Awareness Score" value={ANALYTICS.avgAwareness} icon={<Gauge size={18} />} tone="teal" badge={{ text: '+8 pts vs last quarter', tone: 'success' }} />
        <MetricCard label="Approval Rate" value={pct(ANALYTICS.approvalRate, 0)} icon={<BarChart3 size={18} />} tone="success" sub="Across all decided cases" />
        <MetricCard label="Manual Review Rate" value={pct(ANALYTICS.manualReviewRate, 0)} icon={<Users size={18} />} tone="warning" sub="Routed to credit officers" />
        <MetricCard label="Avg Qist Deviation" value={pct(ANALYTICS.avgQistDeviation)} icon={<Scale size={18} />} tone="info" sub="Fair share vs traditional split" />
        <MetricCard label="Actively Monitored" value={ANALYTICS.activeMonitored} icon={<Activity size={18} />} tone="navy" sub="Customers under Rased" />
        <MetricCard label="Open Rased Alerts" value={ANALYTICS.rasedAlerts} icon={<Radar size={18} />} tone="danger" sub="Awaiting acknowledgement" />
      </div>

      {/* Charts row */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Trend line */}
        <Card title="Awareness trend" subtitle="Portfolio average · last 8 weeks" className="anim-rise">
          <svg viewBox="0 0 300 150" className="w-full">
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1={14} x2={286} y1={18 + i * 38} y2={18 + i * 38} stroke="var(--color-line)" strokeWidth={1} />
            ))}
            <polyline
              points={trendPoints(ANALYTICS.awarenessTrend, 300, 150, 16)}
              fill="none"
              stroke="var(--color-teal)"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="chart-line"
            />
            {ANALYTICS.awarenessTrend.map((_, i) => {
              const pts = trendPoints(ANALYTICS.awarenessTrend, 300, 150, 16).split(' ')[i].split(',')
              return <circle key={i} cx={pts[0]} cy={pts[1]} r={3} fill="var(--color-teal)" />
            })}
          </svg>
          <p className="mt-1 text-xs font-light text-muted">
            {ANALYTICS.awarenessTrend[0]} → {ANALYTICS.awarenessTrend[ANALYTICS.awarenessTrend.length - 1]} · steady lift as education tips land
          </p>
        </Card>

        {/* Monthly bars */}
        <Card title="Approvals by month" subtitle="H1 2026" className="anim-rise">
          <div className="flex h-40 items-end justify-between gap-2.5 px-1">
            {ANALYTICS.approvalsByMonth.map((m, i) => (
              <div key={m.label} className="flex flex-1 flex-col items-center gap-1.5">
                <span className="text-xs font-semibold text-ink">{m.value}</span>
                <div
                  className="anim-grow w-full rounded-t-md bg-teal transition-colors duration-200 hover:bg-teal-dark"
                  style={{ height: `${(m.value / maxApprovals) * 100}%`, animationDelay: `${i * 0.07}s` }}
                />
                <span className="text-[11px] font-light text-muted">{m.label}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Deviation donut */}
        <Card title="Qist deviation distribution" subtitle="Share of decided cases" className="anim-rise">
          <div className="flex items-center gap-5">
            <svg viewBox="0 0 130 130" className="h-32 w-32 shrink-0 -rotate-90">
              <circle cx={65} cy={65} r={donutR} fill="none" stroke="var(--color-line)" strokeWidth={14} />
              {ANALYTICS.deviationDistribution.map((seg) => {
                const len = (seg.value / donutTotal) * donutC
                const el = (
                  <circle
                    key={seg.label}
                    cx={65}
                    cy={65}
                    r={donutR}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={14}
                    strokeDasharray={`${len} ${donutC - len}`}
                    strokeDashoffset={-donutOffset}
                    style={{ transition: 'stroke-dashoffset 0.9s ease' }}
                  />
                )
                donutOffset += len
                return el
              })}
            </svg>
            <div className="space-y-2">
              <p className="text-xl font-semibold text-ink">{pct(ANALYTICS.avgQistDeviation)} avg</p>
              {ANALYTICS.deviationDistribution.map((seg) => (
                <p key={seg.label} className="flex items-center gap-2 text-xs font-light text-muted">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: seg.color }} />
                  {seg.label} · {seg.value}%
                </p>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Tables row */}
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card title="Performance by risk level" className="anim-rise" pad="p-3">
          <DataTable columns={riskColumns} rows={ANALYTICS.byRiskLevel} rowKey={(r) => r.risk} />
        </Card>

        <div className="space-y-4">
          <Card title="Pipeline by stage" className="anim-rise">
            <div className="space-y-3">
              {ANALYTICS.byStage.map((s) => (
                <div key={s.stage}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-light text-muted">{s.stage}</span>
                    <span className="font-semibold text-ink">{s.cases}</span>
                  </div>
                  <ProgressBar value={(s.cases / 58) * 100} height="h-1.5" tone="navy" />
                </div>
              ))}
            </div>
          </Card>

          <Card title="Recent Rased alerts" className="anim-rise">
            <ul className="space-y-2.5">
              {ALERTS.filter((a) => a.source === 'Rased').map((a) => (
                <li key={a.id} className="flex items-center gap-2 text-sm font-light text-ink">
                  <Badge tone={severityTone(a.severity)}>{a.severity}</Badge>
                  <span className="truncate">{a.title}</span>
                </li>
              ))}
            </ul>
            <Button
              size="sm"
              variant="secondary"
              full
              className="mt-4"
              onClick={() => toast('Deeper cohort analytics ship in the production build.', 'info')}
            >
              Explore Insights
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
