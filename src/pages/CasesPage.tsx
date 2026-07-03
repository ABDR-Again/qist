import { useMemo, useState } from 'react'
import { CheckCircle2, FolderOpen, Search, ShieldQuestion, XCircle } from 'lucide-react'
import Badge, { rasedTone, reviewTone, riskTone } from '../components/Badge'
import Card from '../components/Card'
import DataTable, { type Column } from '../components/DataTable'
import MetricCard from '../components/MetricCard'
import { CASES, CASE_TABS } from '../data/mockCases'
import { pct } from '../lib/format'
import { useApp } from '../state'
import type { CaseRecord } from '../types'

const RISK_FILTERS = ['All risk levels', 'Low', 'Moderate-Low', 'Moderate', 'Moderate-High', 'High'] as const

export default function CasesPage() {
  const { selectCase } = useApp()
  const [tab, setTab] = useState<(typeof CASE_TABS)[number]>('All Cases')
  const [query, setQuery] = useState('')
  const [risk, setRisk] = useState<(typeof RISK_FILTERS)[number]>('All risk levels')

  const rows = useMemo(() => {
    return CASES.filter((c) => {
      if (tab !== 'All Cases' && c.reviewState !== tab) return false
      if (risk !== 'All risk levels' && c.riskLevel !== risk) return false
      const q = query.trim().toLowerCase()
      if (q && !`${c.id} ${c.customer}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [tab, query, risk])

  const counts = useMemo(
    () => ({
      total: CASES.length,
      review: CASES.filter((c) => c.reviewState === 'Manual Review').length,
      approved: CASES.filter((c) => c.reviewState === 'Approved').length,
      declined: CASES.filter((c) => c.reviewState === 'Declined').length,
    }),
    [],
  )

  const columns: Column<CaseRecord>[] = [
    { key: 'id', header: 'Case ID', render: (r) => <span className="font-semibold text-teal-dark">{r.id}</span> },
    { key: 'customer', header: 'Customer', render: (r) => <span className="font-semibold text-ink">{r.customer}</span> },
    { key: 'score', header: 'Score', align: 'center', render: (r) => <span className="font-semibold">{r.score}</span> },
    { key: 'risk', header: 'Risk Level', render: (r) => <Badge tone={riskTone(r.riskLevel)} dot>{r.riskLevel}</Badge> },
    {
      key: 'dev',
      header: 'Qist Deviation',
      align: 'center',
      render: (r) => (
        <span className={`font-semibold ${r.qistDeviation > 0.12 ? 'text-danger' : 'text-success'}`}>
          {pct(r.qistDeviation)}
        </span>
      ),
    },
    { key: 'rased', header: 'Rased', render: (r) => <Badge tone={rasedTone(r.rased)} dot>{r.rased}</Badge> },
    { key: 'stage', header: 'Stage', render: (r) => <span className="font-light text-muted">{r.stage}</span> },
    { key: 'state', header: 'Status', render: (r) => <Badge tone={reviewTone(r.reviewState)}>{r.reviewState}</Badge> },
  ]

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Active Cases" value={counts.total} icon={<FolderOpen size={18} />} tone="teal" sub="Across all stages" />
        <MetricCard label="Manual Review" value={counts.review} icon={<ShieldQuestion size={18} />} tone="warning" sub="Waiting on a credit officer" />
        <MetricCard label="Approved" value={counts.approved} icon={<CheckCircle2 size={18} />} tone="success" sub="Offer sent or accepted" />
        <MetricCard label="Declined" value={counts.declined} icon={<XCircle size={18} />} tone="danger" sub="Education path suggested" />
      </div>

      <Card className="anim-rise" pad="p-0">
        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-line px-4 pt-4">
          {CASE_TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`press rounded-t-control px-4 py-2.5 text-sm transition-all duration-200 ${
                tab === t
                  ? 'border-b-2 border-teal font-semibold text-teal-dark'
                  : 'font-light text-muted hover:text-ink'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 px-4 py-4">
          <div className="relative min-w-56 flex-1">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by case ID or customer…"
              className="w-full rounded-control border border-line bg-page py-2 pl-9 pr-3 text-sm font-light outline-none transition-all duration-200 focus:border-teal/50 focus:bg-white focus:ring-2 focus:ring-teal/15"
            />
          </div>
          <select
            value={risk}
            onChange={(e) => setRisk(e.target.value as (typeof RISK_FILTERS)[number])}
            className="rounded-control border border-line bg-white px-3 py-2 text-sm font-light outline-none transition-all duration-200 focus:border-teal/50 focus:ring-2 focus:ring-teal/15"
          >
            {RISK_FILTERS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <p className="ml-auto text-xs font-light text-muted">
            {rows.length} of {CASES.length} cases · click a row to open Customer 360
          </p>
        </div>

        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(r) => r.id}
          onRowClick={(r) => selectCase(r.id)}
          empty="No cases match the current filters."
        />
      </Card>
    </div>
  )
}
