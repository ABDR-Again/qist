import { useMemo, useState } from 'react'
import { BellRing, CheckCheck, FolderOpen } from 'lucide-react'
import Badge, { severityTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import { ALERTS, ALERT_TABS } from '../data/mockCases'
import { useApp } from '../state'
import { severityLabel, sourceLabel } from '../lib/labels'
import type { AlertSeverity } from '../types'

const SEVERITIES: AlertSeverity[] = ['High', 'Medium', 'Low', 'Info']

const TAB_LABELS: Record<(typeof ALERT_TABS)[number], string> = {
  All: 'الكل',
  Qist: 'قسط',
  Rased: 'راصد',
  Reviews: 'المراجعات',
  Tasks: 'المهام',
}

export default function AlertsCenterPage() {
  const { navigate, toast } = useApp()
  const [tab, setTab] = useState<(typeof ALERT_TABS)[number]>('All')
  const [read, setRead] = useState<Set<string>>(new Set())

  const rows = useMemo(
    () => ALERTS.filter((a) => tab === 'All' || a.source === tab),
    [tab],
  )

  const bySource = useMemo(() => {
    const m = new Map<string, number>()
    for (const a of ALERTS) m.set(a.source, (m.get(a.source) ?? 0) + 1)
    return [...m.entries()]
  }, [])

  const markAll = () => {
    setRead(new Set(ALERTS.map((a) => a.id)))
    toast('تم تعليم كل الإشعارات كمقروءة (تجريبي).', 'info')
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
      <Card className="anim-rise" pad="p-0">
        <div className="flex flex-wrap gap-1 border-b border-line px-4 pt-4">
          {ALERT_TABS.map((t) => (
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
              <span className="mr-1.5 text-xs text-muted">
                {t === 'All' ? ALERTS.length : ALERTS.filter((a) => a.source === t).length}
              </span>
            </button>
          ))}
        </div>

        <ul className="divide-y divide-line/70">
          {rows.map((alert) => {
            const isRead = read.has(alert.id)
            return (
              <li key={alert.id}>
                <button
                  onClick={() => {
                    setRead((prev) => new Set(prev).add(alert.id))
                  }}
                  className={`flex w-full items-start gap-3.5 px-5 py-4 text-right transition-all duration-200 hover:bg-mint/40 ${
                    isRead ? 'opacity-55' : ''
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                      isRead ? 'bg-line' : alert.severity === 'High' ? 'dot-pulse bg-danger' : 'bg-teal'
                    }`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-ink">{alert.title}</span>
                      <Badge tone={severityTone(alert.severity)}>{severityLabel(alert.severity)}</Badge>
                      <Badge tone="neutral">{sourceLabel(alert.source)}</Badge>
                    </span>
                    <span className="mt-0.5 block text-sm font-light leading-relaxed text-muted">{alert.detail}</span>
                    <span className="mt-1 block text-[11px] font-light text-muted/70">
                      {alert.time}
                      {isRead ? ' · مقروء' : ' · انقر للتعليم كمقروء'}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </Card>

      <div className="space-y-4">
        <Card title="لمحة اليوم" className="anim-slide-right">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-control bg-danger-soft text-danger">
              <BellRing size={20} />
            </span>
            <div>
              <p className="text-2xl font-semibold text-ink">{ALERTS.length - read.size}</p>
              <p className="text-xs font-light text-muted">إشعارات غير مقروءة</p>
            </div>
          </div>
        </Card>

        <Card title="حسب الشدة" className="anim-slide-right">
          <div className="space-y-3.5">
            {SEVERITIES.map((s) => {
              const count = ALERTS.filter((a) => a.severity === s).length
              return (
                <div key={s}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-light text-muted">{severityLabel(s)}</span>
                    <span className="font-semibold text-ink">{count}</span>
                  </div>
                  <ProgressBar
                    value={(count / ALERTS.length) * 100}
                    height="h-1.5"
                    tone={s === 'High' ? 'danger' : s === 'Medium' ? 'gold' : s === 'Low' ? 'teal' : 'navy'}
                  />
                </div>
              )
            })}
          </div>
        </Card>

        <Card title="حسب المصدر" className="anim-slide-right">
          <div className="flex flex-wrap gap-2">
            {bySource.map(([source, count]) => (
              <Badge key={source} tone="info">
                {sourceLabel(source as typeof ALERTS[number]['source'])} · {count}
              </Badge>
            ))}
          </div>
        </Card>

        <Card title="إجراءات سريعة" className="anim-slide-right">
          <div className="space-y-2.5">
            <Button size="sm" variant="secondary" full icon={<CheckCheck size={15} />} onClick={markAll}>
              تعليم الكل كمقروء
            </Button>
            <Button size="sm" full icon={<FolderOpen size={15} />} onClick={() => navigate('cases')}>
              فتح مساحة الحالات
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
