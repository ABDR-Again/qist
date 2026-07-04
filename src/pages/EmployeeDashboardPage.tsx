import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  FileText,
  Gauge,
  Radar,
  RefreshCw,
  Scale,
  XCircle,
} from 'lucide-react'
import Badge, { decisionTone, rasedTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import MetricCard from '../components/MetricCard'
import ProgressBar from '../components/ProgressBar'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'
import { getRecommendation } from '../lib/recommendation'
import { pct, pts } from '../lib/format'
import { PLAYERS } from '../lib/qist'
import { RECENT_ACTIVITY } from '../data/mockCases'
import { commitmentLabel, decisionLabel, playerLabel, rasedLabel, riskLabel } from '../lib/labels'

export default function EmployeeDashboardPage() {
  const { sim, qist, navigate } = useApp()

  const rec = getRecommendation({
    score: sim.score,
    riskLevel: sim.riskLevel,
    rasedStatus: sim.rased.status,
    maxDeviation: qist.maxDeviation,
    threshold: qist.threshold,
  })

  return (
    <div className="space-y-6">
      <div className="anim-rise flex flex-wrap items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-navy">لوحة القرار</h1>
          <p className="text-sm font-light text-muted">
            {sim.customerName} · CASE-2101 · عرض موحد من SimuLend + Qist
          </p>
        </div>
        <Badge tone={decisionTone(rec.decision)} dot className="mr-auto px-3 py-1.5 text-sm">
          {decisionLabel(rec.decision)}
        </Badge>
      </div>

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card hover pad="p-5" className="flex items-center gap-4">
          <ScoreRing value={sim.score} size={76} stroke={7} suffix="" />
          <div>
            <p className="text-[13px] font-light text-muted">درجة العميل</p>
            <p className="text-lg font-semibold text-ink">{sim.score}/100</p>
          </div>
        </Card>
        <MetricCard label="مستوى المخاطر" value={riskLabel(sim.riskLevel)} icon={<Gauge size={18} />} tone={riskTone(sim.riskLevel)} sub="من SimuLend" />
        <MetricCard label="حالة راصد" value={rasedLabel(sim.rased.status)} icon={<Radar size={18} />} tone={rasedTone(sim.rased.status)} sub={`الاتساق ${sim.rased.consistency}/100`} />
        <MetricCard
          label="انحراف قسط"
          value={pct(qist.maxDeviation)}
          icon={<Scale size={18} />}
          tone={qist.flaggedForReview ? 'danger' : 'success'}
          sub={qist.flaggedForReview ? `أعلى من حد ${pct(qist.threshold, 0)}` : `ضمن حد ${pct(qist.threshold, 0)}`}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card className="anim-rise" pad="p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-control bg-mint text-teal-dark">
              <BadgeCheck size={20} />
            </span>
            <div>
              <p className="text-[13px] font-light text-muted">التوصية النهائية</p>
              <p className="text-xl font-semibold text-ink">{decisionLabel(rec.decision)}</p>
            </div>
            <Badge tone={qist.flaggedForReview ? 'danger' : 'success'} dot className="mr-auto">
              علامة المراجعة · {qist.flaggedForReview ? 'مرفوعة' : 'غير مرفوعة'}
            </Badge>
          </div>

          <p className="mt-4 text-[15px] font-light leading-relaxed text-muted">{rec.explanation}</p>

          <div className="mt-5 grid gap-2 border-t border-line pt-4 sm:grid-cols-2">
            {rec.checks.map((check) => (
              <p key={check.label} className="flex items-center gap-2 text-sm font-light text-ink">
                {check.pass ? (
                  <CheckCircle2 size={16} className="shrink-0 text-success" />
                ) : (
                  <XCircle size={16} className="shrink-0 text-danger" />
                )}
                {check.label}
              </p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button icon={<BadgeCheck size={16} />} onClick={() => navigate('final-offer')}>
              فتح العرض النهائي
            </Button>
            <Button variant="secondary" icon={<FileText size={16} />} onClick={() => navigate('customer-report')}>
              عرض تقرير العميل
            </Button>
            <Button variant="ghost" icon={<RefreshCw size={16} />} onClick={() => navigate('transaction')}>
              إعادة تشغيل قسط
            </Button>
          </div>
        </Card>

        <Card title="حصة قسط العادلة مقابل التقليدية" className="anim-slide-right" pad="p-6">
          <div className="space-y-4">
            {PLAYERS.map((p) => (
              <div key={p}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-ink">{playerLabel(p)}</span>
                  <span className="font-light text-muted">
                    {pct(qist.fairShare[p])}{' '}
                    <span className={qist.differences[p] >= 0 ? 'text-success' : 'text-gold'}>
                      ({pts(qist.differences[p])})
                    </span>
                  </span>
                </div>
                <ProgressBar value={qist.fairShare[p] * 100} height="h-1.5" />
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-line pt-3.5 text-xs font-light leading-relaxed text-muted">
            المرجع التقليدي · البنك {pct(qist.traditionalSplit.Bank, 0)} · العميل{' '}
            {pct(qist.traditionalSplit.Client, 0)} · المستثمر {pct(qist.traditionalSplit.Investor, 0)}
          </p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="إشارات ملف العميل" subtitle="المدخلات التي اعتمدت عليها التوصية" className="anim-rise">
          <div className="flex flex-wrap gap-2">
            <Badge tone="teal" dot>دخل براتب</Badge>
            <Badge tone="success" dot>استقرار الدخل · مرتفع</Badge>
            <Badge tone="info" dot>الالتزامات القائمة · منخفضة</Badge>
            <Badge tone={sim.commitment.label === 'Strong' ? 'success' : 'warning'} dot>
              الالتزام · {commitmentLabel(sim.commitment.label)}
            </Badge>
            {sim.strengths.slice(0, 2).map((s) => (
              <Badge key={s.dimension} tone="navy" dot>
                {s.label} · {s.score}
              </Badge>
            ))}
          </div>
          <p className="mt-4 text-sm font-light leading-relaxed text-muted">{sim.summary}</p>
        </Card>

        <Card title="النشاط الأخير" className="anim-rise">
          <ul className="space-y-0">
            {RECENT_ACTIVITY.map((item, i) => (
              <li key={item.title} className="relative flex gap-3.5 pb-5 last:pb-0">
                {i < RECENT_ACTIVITY.length - 1 && (
                  <span className="absolute right-[5px] top-4 h-full w-px bg-line" />
                )}
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-teal" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">{item.title}</span>
                  <span className="block text-xs font-light leading-relaxed text-muted">{item.detail}</span>
                  <span className="block text-[11px] font-light text-muted/70">{item.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="anim-rise flex justify-end">
        <Button variant="secondary" iconRight={<ArrowRight size={16} />} onClick={() => navigate('cases')}>
          الانتقال إلى مساحة الحالات
        </Button>
      </div>
    </div>
  )
}
