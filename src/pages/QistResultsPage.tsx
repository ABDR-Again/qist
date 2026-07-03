import { ArrowRight, Landmark, ShieldAlert, ShieldCheck, TrendingUp, UserRound } from 'lucide-react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import DataTable, { type Column } from '../components/DataTable'
import { useApp } from '../state'
import { pct, pkr, pts } from '../lib/format'
import { PLAYERS } from '../lib/qist'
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
    { key: 'party', header: 'Party', render: (r) => <span className="font-semibold text-ink">{r.party}</span> },
    { key: 'trad', header: 'Traditional Split', render: (r) => <span className="font-light">{pct(r.traditional, 0)}</span> },
    { key: 'fair', header: 'Qist Fair Share', render: (r) => <span className="font-semibold text-teal-dark">{pct(r.fair)}</span> },
    {
      key: 'diff',
      header: 'Difference',
      render: (r) => (
        <Badge tone={Math.abs(r.diff) > qist.threshold ? 'danger' : r.diff >= 0 ? 'success' : 'warning'}>
          {pts(r.diff)}
        </Badge>
      ),
    },
  ]

  /* Deviation bar geometry: scale so the threshold marker sits at 60% width. */
  const barMax = qist.threshold / 0.6
  const devWidth = Math.min(100, (qist.maxDeviation / barMax) * 100)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="anim-rise flex flex-wrap items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-navy">Qist Engine Results</h1>
          <p className="text-sm font-light text-muted">
            Exact Shapley allocation over a return pool of {pkr(qist.returnPool)} (
            {qistInput.realizedReturnRate && qistInput.realizedReturnRate > 0 ? 'realized' : 'expected'}{' '}
            return)
          </p>
        </div>
        <Badge tone={overThreshold ? 'danger' : 'success'} dot className="ml-auto">
          {overThreshold ? 'Requires Review' : 'Below review threshold'}
        </Badge>
      </div>

      {/* Fair share cards */}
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
                  {pts(diff)} vs traditional
                </Badge>
              </div>
              <p className="mt-3 text-[13px] font-light text-muted">{p} · Qist Fair Share</p>
              <p className="mt-0.5 text-3xl font-semibold text-ink">{pct(qist.fairShare[p])}</p>
              <p className="mt-1 text-xs font-light text-muted">Shapley value · {pkr(qist.shapley[p])}</p>
            </Card>
          )
        })}
      </div>

      {/* Comparison visual + table */}
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card title="Allocation comparison" subtitle="Traditional split vs Qist fair share" className="anim-rise">
          <div className="space-y-6">
            {(['Traditional', 'Qist'] as const).map((kind) => (
              <div key={kind}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{kind} split</p>
                <div className="flex h-9 w-full overflow-hidden rounded-control">
                  {PLAYERS.map((p) => {
                    const value = kind === 'Traditional' ? qist.traditionalSplit[p] : qist.fairShare[p]
                    return (
                      <div
                        key={p}
                        title={`${p} · ${pct(value)}`}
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
                  {p}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <Card title="Detailed comparison" className="anim-rise" pad="p-3">
          <DataTable columns={columns} rows={rows} rowKey={(r) => r.party} />
        </Card>
      </div>

      {/* Deviation + review flag */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Deviation" subtitle="Largest gap between fair share and traditional split" className="anim-rise">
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
            {/* Threshold marker at 60% */}
            <div className="absolute top-1/2 h-5 w-0.5 -translate-y-1/2 rounded bg-navy" style={{ left: '60%' }} />
            <p className="mt-2 text-xs font-light text-muted" style={{ marginLeft: 'calc(60% - 3rem)' }}>
              {pct(qist.threshold, 0)} review threshold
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
              <p className="font-semibold text-ink">Review Flag</p>
              <p className={`mt-0.5 text-lg font-semibold ${overThreshold ? 'text-danger' : 'text-success'}`}>
                {overThreshold ? 'Above threshold / Requires Review' : 'Below review threshold'}
              </p>
              <p className="mt-1.5 text-sm font-light leading-relaxed text-muted">
                {overThreshold
                  ? `The maximum deviation of ${pct(qist.maxDeviation)} exceeds the ${pct(qist.threshold, 0)} limit, so this allocation is routed to a credit officer before terms are issued.`
                  : `All parties sit within ${pct(qist.threshold, 0)} of the traditional split — the proposed terms are consistent with a fair distribution of value.`}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Explanation */}
      <Card title="How Qist reached this allocation" className="anim-rise">
        <p className="max-w-4xl text-[15px] font-light leading-relaxed text-muted">{qist.explanation}</p>
        <div className="mt-4 grid gap-3 border-t border-line pt-4 text-xs font-light text-muted sm:grid-cols-3">
          <p>
            <span className="font-semibold text-ink">Bank + Investor</span> — capital without a
            borrower earns only a 2% base yield.
          </p>
          <p>
            <span className="font-semibold text-ink">Bank + Client</span> — a bank-funded-only
            deal, capped by the bank's capital share and the client's commitment.
          </p>
          <p>
            <span className="font-semibold text-ink">Client + Investor</span> — direct financing,
            discounted for losing bank servicing and for client risk.
          </p>
        </div>
      </Card>

      <div className="anim-rise">
        <Button size="lg" iconRight={<ArrowRight size={17} />} onClick={() => navigate('dashboard')}>
          Review Decision
        </Button>
      </div>
    </div>
  )
}
