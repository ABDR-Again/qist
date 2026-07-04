import { useMemo, useState } from 'react'
import { CheckCircle2, FolderOpen, Search, ShieldQuestion, XCircle } from 'lucide-react'
import Badge, { rasedTone, reviewTone, riskTone } from '../components/Badge'
import Card from '../components/Card'
import DataTable, { type Column } from '../components/DataTable'
import MetricCard from '../components/MetricCard'
import { CASES, CASE_TABS } from '../data/mockCases'
import { pct } from '../lib/format'
import { useApp } from '../state'
import { rasedLabel, reviewLabel, riskLabel } from '../lib/labels'
import type { CaseRecord, RiskLevel } from '../types'

const RISK_FILTERS = ['All risk levels', 'Low', 'Moderate-Low', 'Moderate', 'Moderate-High', 'High'] as const

const TAB_LABELS: Record<(typeof CASE_TABS)[number], string> = {
  'All Cases': 'كل الحالات',
  'In Progress': 'قيد التنفيذ',
  'Manual Review': 'مراجعة يدوية',
  Approved: 'معتمدة',
  Declined: 'مرفوضة',
  Closed: 'مغلقة',
}

function riskFilterLabel(value: (typeof RISK_FILTERS)[number]): string {
  return value === 'All risk levels' ? 'كل مستويات المخاطر' : riskLabel(value as RiskLevel)
}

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
    { key: 'id', header: 'رقم الحالة', render: (r) => <span className="font-semibold text-teal-dark">{r.id}</span> },
    { key: 'customer', header: 'العميل', render: (r) => <span className="font-semibold text-ink">{r.customer}</span> },
    { key: 'score', header: 'الدرجة', align: 'center', render: (r) => <span className="font-semibold">{r.score}</span> },
    { key: 'risk', header: 'المخاطر', render: (r) => <Badge tone={riskTone(r.riskLevel)} dot>{riskLabel(r.riskLevel)}</Badge> },
    {
      key: 'dev',
      header: 'انحراف قسط',
      align: 'center',
      render: (r) => (
        <span className={`font-semibold ${r.qistDeviation > 0.12 ? 'text-danger' : 'text-success'}`}>
          {pct(r.qistDeviation)}
        </span>
      ),
    },
    { key: 'rased', header: 'راصد', render: (r) => <Badge tone={rasedTone(r.rased)} dot>{rasedLabel(r.rased)}</Badge> },
    { key: 'stage', header: 'المرحلة', render: (r) => <span className="font-light text-muted">{r.stage}</span> },
    { key: 'state', header: 'الحالة', render: (r) => <Badge tone={reviewTone(r.reviewState)}>{reviewLabel(r.reviewState)}</Badge> },
  ]

  return (
    <div className="space-y-6">
      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="الحالات النشطة" value={counts.total} icon={<FolderOpen size={18} />} tone="teal" sub="عبر كل المراحل" />
        <MetricCard label="مراجعة يدوية" value={counts.review} icon={<ShieldQuestion size={18} />} tone="warning" sub="بانتظار مسؤول ائتمان" />
        <MetricCard label="معتمدة" value={counts.approved} icon={<CheckCircle2 size={18} />} tone="success" sub="العرض مرسل أو مقبول" />
        <MetricCard label="مرفوضة" value={counts.declined} icon={<XCircle size={18} />} tone="danger" sub="تم اقتراح مسار توعوي" />
      </div>

      <Card className="anim-rise" pad="p-0">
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
              {TAB_LABELS[t]}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 px-4 py-4">
          <div className="relative min-w-56 flex-1">
            <Search size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث برقم الحالة أو العميل..."
              className="w-full rounded-control border border-line bg-page py-2 pl-3 pr-9 text-sm font-light outline-none transition-all duration-200 focus:border-teal/50 focus:bg-white focus:ring-2 focus:ring-teal/15"
            />
          </div>
          <select
            value={risk}
            onChange={(e) => setRisk(e.target.value as (typeof RISK_FILTERS)[number])}
            className="rounded-control border border-line bg-white px-3 py-2 text-sm font-light outline-none transition-all duration-200 focus:border-teal/50 focus:ring-2 focus:ring-teal/15"
          >
            {RISK_FILTERS.map((r) => (
              <option key={r} value={r}>{riskFilterLabel(r)}</option>
            ))}
          </select>
          <p className="mr-auto text-xs font-light text-muted">
            {rows.length} من {CASES.length} حالة · انقر صفًا لفتح ملف العميل 360
          </p>
        </div>

        <DataTable
          columns={columns}
          rows={rows}
          rowKey={(r) => r.id}
          onRowClick={(r) => selectCase(r.id)}
          empty="لا توجد حالات تطابق عوامل التصفية الحالية."
        />
      </Card>
    </div>
  )
}
