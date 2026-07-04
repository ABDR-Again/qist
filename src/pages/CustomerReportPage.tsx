import { CalendarDays, Download, Lightbulb, PhoneCall, PiggyBank, Target } from 'lucide-react'
import Badge, { riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'
import { sar } from '../lib/format'
import { commitmentLabel, riskLabel } from '../lib/labels'

const ROADMAP = [
  {
    horizon: '3 أشهر',
    icon: Target,
    text: 'بناء احتياطي مصروفات لشهر واحد والحفاظ على كل قسط في موعده لتقوية البصمة السلوكية.',
  },
  {
    horizon: '6 أشهر',
    icon: PiggyBank,
    text: 'زيادة صندوق الطوارئ إلى شهرين من الدخل، وهذا غالبًا يرفع درجة الوعي إلى نطاق المخاطر المنخفضة.',
  },
  {
    horizon: '12 شهرًا',
    icon: CalendarDays,
    text: 'مع سجل راصد نظيف، يمكن فتح حدود أعلى وأسعار أفضل ومنتجات استشارية استثمارية.',
  },
]

export default function CustomerReportPage() {
  const { sim, toast } = useApp()

  const eligibility = Math.round((sim.score * 12000) / 50000) * 50000

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Card className="anim-rise" pad="p-7">
        <div className="flex flex-wrap items-center gap-6">
          <ScoreRing value={sim.score} size={140} stroke={11} label="درجة الوعي المالي" />
          <div className="min-w-0 flex-1">
            <Badge tone="teal" dot className="mb-2">
              تقرير مالي شخصي
            </Badge>
            <h1 className="text-2xl font-semibold text-navy">
              {sim.customerName}، هذا ما تقوله قراراتك المالية عنك
            </h1>
            <p className="mt-2 text-[15px] font-light leading-relaxed text-muted">{sim.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone={riskTone(sim.riskLevel)} dot>
                مخاطر {riskLabel(sim.riskLevel)}
              </Badge>
              <Badge tone={sim.commitment.label === 'Strong' ? 'success' : 'warning'} dot>
                التزام {commitmentLabel(sim.commitment.label)}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="نقاط قوتك" className="anim-rise">
          <ul className="space-y-4">
            {sim.strengths.map((s) => (
              <li key={s.dimension}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-semibold text-ink">{s.label}</span>
                  <span className="font-semibold text-teal-dark">{s.score}/100</span>
                </div>
                <ProgressBar value={s.score} height="h-1.5" />
              </li>
            ))}
          </ul>
        </Card>

        <Card title="مجالات التحسين" className="anim-rise">
          <ul className="space-y-4">
            {sim.improvements.map((s) => (
              <li key={s.dimension}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="font-semibold text-ink">{s.label}</span>
                  <span className="font-semibold text-gold">{s.score}/100</span>
                </div>
                <ProgressBar value={s.score} tone="gold" height="h-1.5" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="نصائح عملية" subtitle="عادات صغيرة تؤثر بقوة على درجتك" className="anim-rise">
        <ul className="stagger grid gap-3 sm:grid-cols-2">
          {sim.improvements.map((s) => (
            <li key={s.dimension} className="flex items-start gap-3 rounded-control border border-line bg-page p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-gold-soft text-gold">
                <Lightbulb size={16} />
              </span>
              <span className="text-sm font-light leading-relaxed text-ink">{s.tip}</span>
            </li>
          ))}
          <li className="flex items-start gap-3 rounded-control border border-line bg-page p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-mint text-teal-dark">
              <Lightbulb size={16} />
            </span>
            <span className="text-sm font-light leading-relaxed text-ink">
              استمر في الإجابة بصدق، فالبصمة تعمل بأفضل صورة عندما تعكس السلوك الحقيقي.
            </span>
          </li>
        </ul>
      </Card>

      <Card title="خارطة الطريق المالية" subtitle="إلى أين يمكن أن تقودك العادات المنتظمة" className="anim-rise">
        <div className="stagger grid gap-3 sm:grid-cols-3">
          {ROADMAP.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.horizon}
                className="rounded-control border border-line bg-page p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-mint/50"
              >
                <span className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-control bg-white text-teal shadow-card">
                  <Icon size={17} />
                </span>
                <p className="text-sm font-semibold text-ink">{step.horizon}</p>
                <p className="mt-1 text-xs font-light leading-relaxed text-muted">{step.text}</p>
              </div>
            )
          })}
        </div>
      </Card>

      <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-teal-dark">أهلية التمويل المقترحة</p>
            <p className="mt-1 text-3xl font-semibold text-navy">حتى {sar(eligibility)}</p>
            <p className="mt-1 text-xs font-light text-muted">
              تقديرية فقط، بناءً على درجة الوعي الحالية {sim.score}/100. تعتمد الشروط النهائية على مراجعة قسط الكاملة.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              icon={<Download size={16} />}
              onClick={() => toast('التقرير جاهز للتنزيل في الوضع التجريبي.')}
            >
              تنزيل PDF
            </Button>
            <Button
              variant="secondary"
              icon={<PhoneCall size={16} />}
              onClick={() => toast('سيتصل بك مستشار خلال يوم عمل واحد (تجريبي).', 'info')}
            >
              حجز اتصال مع مستشار
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
