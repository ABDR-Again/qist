import { Activity, BellRing, FolderOpen, Radar, RefreshCcw, ShieldQuestion } from 'lucide-react'
import Badge, { rasedTone, severityTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import DataTable, { type Column } from '../components/DataTable'
import MetricCard from '../components/MetricCard'
import { DECLARED_OBSERVED, RASED_SIGNALS } from '../data/mockCases'
import { useApp } from '../state'
import { rasedLabel, severityLabel } from '../lib/labels'

type ObservedRow = (typeof DECLARED_OBSERVED)[number]

export default function RasedMonitoringPage() {
  const { sim, navigate, toast } = useApp()

  const columns: Column<ObservedRow>[] = [
    { key: 'metric', header: 'المؤشر', render: (r) => <span className="font-semibold text-ink">{r.metric}</span> },
    { key: 'declared', header: 'المعلن (المحاكاة)', render: (r) => <span className="font-light">{r.declared}</span> },
    { key: 'observed', header: 'المرصود (السلوك)', render: (r) => <span className="font-light">{r.observed}</span> },
    {
      key: 'match',
      header: 'المطابقة',
      render: (r) => (
        <Badge tone={r.match ? 'success' : 'warning'} dot>
          {r.match ? 'متسق' : 'تباين'}
        </Badge>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="anim-rise flex flex-wrap items-center gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-navy">مراقبة راصد</h1>
          <p className="text-sm font-light text-muted">
            {sim.customerName} · الاتساق قبل التمويل والسلوك بعده
          </p>
        </div>
        <Badge tone={rasedTone(sim.rased.status)} dot className="mr-auto px-3 py-1.5 text-sm">
          الحالة · {rasedLabel(sim.rased.status)}
        </Badge>
      </div>

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="درجة الاتساق"
          value={`${sim.rased.consistency}/100`}
          icon={<Radar size={18} />}
          tone={rasedTone(sim.rased.status)}
          sub="متوسط إجابات السيناريوهات"
        />
        <MetricCard
          label="مستوى تنبيه الاحتيال"
          value={sim.rased.status === 'Clear' ? 'لا يوجد' : sim.rased.status === 'Watch' ? 'مرتفع نسبيًا' : 'مرتفع'}
          icon={<BellRing size={18} />}
          tone={rasedTone(sim.rased.status)}
          sub="من اكتشاف التناقضات"
        />
        <MetricCard
          label="المطابقة السلوكية"
          value="91%"
          icon={<Activity size={18} />}
          tone="teal"
          sub="النمط المعلن مقابل البيانات المرصودة"
        />
        <MetricCard
          label="إعادة التقييم"
          value="مجدولة"
          icon={<RefreshCcw size={18} />}
          tone="info"
          sub="الفحص التلقائي التالي · 15 يوليو 2026"
        />
      </div>

      <Card
        title="المعلن مقابل المرصود"
        subtitle="يقارن راصد ما اقترحته المحاكاة بما يظهره السلوك الحقيقي"
        className="anim-rise"
        pad="p-3"
      >
        <DataTable columns={columns} rows={DECLARED_OBSERVED} rowKey={(r) => r.metric} />
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card title="إشارات المراقبة" subtitle="الأحدث أولًا" className="anim-rise">
          <ul className="space-y-0">
            {[...RASED_SIGNALS].reverse().map((signal, i, arr) => (
              <li key={signal.title} className="relative flex gap-3.5 pb-5 last:pb-0">
                {i < arr.length - 1 && <span className="absolute right-[5px] top-4 h-full w-px bg-line" />}
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-teal" />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-ink">{signal.title}</span>
                    <Badge tone={severityTone(signal.severity)}>{severityLabel(signal.severity)}</Badge>
                  </span>
                  <span className="block text-xs font-light leading-relaxed text-muted">{signal.detail}</span>
                  <span className="block text-[11px] font-light text-muted/70">{signal.time}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-4">
          <Card className="anim-slide-right border-gold/40 bg-gold-soft/70" pad="p-6">
            <div className="flex items-start gap-3.5">
              <span className="anim-pop flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-gold text-white">
                <ShieldQuestion size={20} />
              </span>
              <div>
                <p className="font-semibold text-ink">تم اكتشاف احتمال عدم اتساق، ويوصى بمراجعة يدوية</p>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-muted">
                  الإنفاق الاختياري في الأسبوع الثالث كان أعلى من النمط المعلن بنسبة 9%. هذا ضمن تحمل إشارة المراقبة، لكن فحصًا بشريًا قصيرًا يحافظ على موثوقية البصمة.
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => toast('تم تأكيد الإشارة. تستمر المراقبة (تجريبي).', 'info')}
                  >
                    تأكيد
                  </Button>
                  <Button size="sm" icon={<FolderOpen size={15} />} onClick={() => navigate('cases')}>
                    فتح الحالة
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="anim-slide-right" pad="p-5">
            <p className="text-sm font-light leading-relaxed text-muted">
              <span className="font-semibold text-ink">كيف يعمل راصد في هذا النموذج:</span> طبقة ما قبل التمويل تعمل مباشرة على إجابات المحاكاة. أما طبقة السلوك بعد التمويل المعروضة هنا فتستخدم بيانات كشف وهمية، وفي الإنتاج ستقرأ تغذيات معاملات حقيقية.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
