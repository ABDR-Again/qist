import { ArrowRight, Landmark, ShieldAlert, ShieldCheck, TrendingUp, UserRound } from 'lucide-react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import DataTable, { type Column } from '../components/DataTable'
import { useApp } from '../state'
import { pct, sar, pts } from '../lib/format'
import { PLAYERS } from '../lib/qist'
import { playerLabel } from '../lib/labels'
import type { Player } from '../types'

const PLAYER_ICONS: Record<Player, typeof Landmark> = {
  Bank: Landmark,
  Client: UserRound,
  Investor: TrendingUp,
}

const PLAYER_COLORS: Record<Player, string> = {
  Bank: 'var(--color-navy)',
  Client: 'var(--color-teal)',
  Investor: 'var(--color-gold)',
}

interface CompareRow {
  party: Player
  traditional: number
  fair: number
  diff: number
}

export default function QistResultsPage() {
  const { qist, qistInput, navigate } = useApp()
  const overThreshold = qist.flaggedForReview

  const rows: CompareRow[] = PLAYERS.map((p) => ({
    party: p,
    traditional: qist.traditionalSplit[p],
    fair: qist.fairShare[p],
    diff: qist.differences[p],
  }))

  const columns: Column<CompareRow>[] = [
    { key: 'party', header: 'الطرف', render: (r) => <span className="font-semibold text-ink">{playerLabel(r.party)}</span> },
    { key: 'trad', header: 'التقسيم التقليدي', render: (r) => <span className="font-light">{pct(r.traditional, 0)}</span> },
    { key: 'fair', header: 'حصة قسط العادلة', render: (r) => <span className="font-semibold text-teal-dark">{pct(r.fair)}</span> },
    {
      key: 'diff',
      header: 'الفرق',
      render: (r) => (
        <Badge tone={Math.abs(r.diff) > qist.threshold ? 'danger' : r.diff >= 0 ? 'success' : 'warning'}>
          {pts(r.diff)}
        </Badge>
      ),
    },
  ]

  const barMax = qist.threshold / 0.6
  const devWidth = Math.min(100, (qist.maxDeviation / barMax) * 100)

  return (
    <div className="space-y-6">
      <div className="anim-rise flex flex-wrap items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-navy">نتائج محرك قسط</h1>
          <p className="text-sm font-light text-muted">
            توزيع شابلي الدقيق على مجمع عائد قدره {sar(qist.returnPool)} (
            {qistInput.realizedReturnRate && qistInput.realizedReturnRate > 0 ? 'فعلي' : 'متوقع'}{' '}
            )
          </p>
        </div>
        <Badge tone={overThreshold ? 'danger' : 'success'} dot className="mr-auto">
          {overThreshold ? 'يتطلب مراجعة' : 'أقل من حد المراجعة'}
        </Badge>
      </div>

      <div className="stagger grid gap-4 sm:grid-cols-3">
        {PLAYERS.map((p) => {
          const Icon = PLAYER_ICONS[p]
          const diff = qist.differences[p]
          return (
            <Card key={p} hover pad="p-5">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-control bg-mint text-teal-dark">
                  <Icon size={18} />
                </span>
                <Badge tone={Math.abs(diff) > qist.threshold ? 'danger' : diff >= 0 ? 'success' : 'warning'}>
                  {pts(diff)} مقابل التقليدي
                </Badge>
              </div>
              <p className="mt-3 text-[13px] font-light text-muted">{playerLabel(p)} · حصة قسط العادلة</p>
              <p className="mt-0.5 text-3xl font-semibold text-ink">{pct(qist.fairShare[p])}</p>
              <p className="mt-1 text-xs font-light text-muted">قيمة شابلي · {sar(qist.shapley[p])}</p>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card title="مقارنة التوزيع" subtitle="التقسيم التقليدي مقابل حصة قسط العادلة" className="anim-rise">
          <div className="space-y-6">
            {(['Traditional', 'Qist'] as const).map((kind) => (
              <div key={kind}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  {kind === 'Traditional' ? 'التقسيم التقليدي' : 'تقسيم قسط'}
                </p>
                <div className="flex h-9 w-full overflow-hidden rounded-control">
                  {PLAYERS.map((p) => {
                    const value = kind === 'Traditional' ? qist.traditionalSplit[p] : qist.fairShare[p]
                    return (
                      <div
                        key={p}
                        title={`${playerLabel(p)} · ${pct(value)}`}
                        className="flex items-center justify-center text-[11px] font-semibold text-white transition-all duration-700"
                        style={{ width: `${value * 100}%`, background: PLAYER_COLORS[p] }}
                      >
                        {value > 0.12 && pct(value, 0)}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap gap-4 text-xs font-light text-muted">
              {PLAYERS.map((p) => (
                <span key={p} className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: PLAYER_COLORS[p] }} />
                  {playerLabel(p)}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <Card title="مقارنة تفصيلية" className="anim-rise" pad="p-3">
          <DataTable columns={columns} rows={rows} rowKey={(r) => r.party} />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="الانحراف" subtitle="أكبر فجوة بين الحصة العادلة والتقسيم التقليدي" className="anim-rise">
          <p className={`text-4xl font-semibold ${overThreshold ? 'text-danger' : 'text-success'}`}>
            {pct(qist.maxDeviation)}
          </p>
          <div className="relative mt-5">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink/5">
              <div
                className={`h-2.5 rounded-full ${overThreshold ? 'bg-danger' : 'bg-teal'}`}
                style={{ width: `${devWidth}%`, transition: 'width 0.9s cubic-bezier(0.22,1,0.36,1)' }}
              />
            </div>
            <div className="absolute top-1/2 h-5 w-0.5 -translate-y-1/2 rounded bg-navy" style={{ left: '60%' }} />
            <p className="mt-2 text-xs font-light text-muted" style={{ marginLeft: 'calc(60% - 3rem)' }}>
              حد المراجعة {pct(qist.threshold, 0)}
            </p>
          </div>
        </Card>

        <Card
          className={`anim-rise ${overThreshold ? 'border-danger/30 bg-danger-soft/60' : 'border-success/30 bg-success-soft/60'}`}
          pad="p-6"
        >
          <div className="flex items-start gap-3.5">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-control ${
                overThreshold ? 'bg-danger text-white' : 'bg-success text-white'
              } anim-pop`}
            >
              {overThreshold ? <ShieldAlert size={20} /> : <ShieldCheck size={20} />}
            </span>
            <div>
              <p className="font-semibold text-ink">علامة المراجعة</p>
              <p className={`mt-0.5 text-lg font-semibold ${overThreshold ? 'text-danger' : 'text-success'}`}>
                {overThreshold ? 'أعلى من الحد / يتطلب مراجعة' : 'أقل من حد المراجعة'}
              </p>
              <p className="mt-1.5 text-sm font-light leading-relaxed text-muted">
                {overThreshold
                  ? `أكبر انحراف ${pct(qist.maxDeviation)} يتجاوز حد ${pct(qist.threshold, 0)}، لذلك يتم توجيه هذا التوزيع إلى مسؤول ائتمان قبل إصدار الشروط.`
                  : `جميع الأطراف ضمن ${pct(qist.threshold, 0)} من التقسيم التقليدي، والشروط المقترحة متسقة مع توزيع عادل للقيمة.`}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Card title="كيف وصل قسط إلى هذا التوزيع" className="anim-rise">
        <p className="max-w-4xl text-[15px] font-light leading-relaxed text-muted">{qist.explanation}</p>
        <div className="mt-4 grid gap-3 border-t border-line pt-4 text-xs font-light text-muted sm:grid-cols-3">
          <p>
            <span className="font-semibold text-ink">البنك + المستثمر</span> · رأس مال دون مقترض يحقق عائدًا أساسيًا 2% فقط.
          </p>
          <p>
            <span className="font-semibold text-ink">البنك + العميل</span> · صفقة ممولة من البنك فقط، محدودة بحصة رأس مال البنك والتزام العميل.
          </p>
          <p>
            <span className="font-semibold text-ink">العميل + المستثمر</span> · تمويل مباشر مخصوم بسبب فقدان خدمة البنك ومخاطر العميل.
          </p>
        </div>
      </Card>

      <div className="anim-rise">
        <Button size="lg" iconRight={<ArrowRight size={17} />} onClick={() => navigate('dashboard')}>
          مراجعة القرار
        </Button>
      </div>
    </div>
  )
}
