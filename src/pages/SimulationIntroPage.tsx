import {
  Brain,
  CheckCircle2,
  Clock,
  ListChecks,
  Lock,
  MessageSquareText,
  PlayCircle,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import { useApp } from '../state'

const MEASURES = [
  { icon: Brain, label: 'الوعي المالي', text: 'كيف يتم التفكير في قرارات المال' },
  { icon: ShieldCheck, label: 'مستوى المخاطر', text: 'نطاق مخاطر مبني على السلوك وليس فحص التاريخ فقط' },
  { icon: Sparkles, label: 'ملخص ذكي', text: 'وصف واضح لأنماط اتخاذ القرار' },
  { icon: Scale, label: 'دعم العدالة', text: 'مدخلات تساعد قسط على توزيع القيمة بعدالة' },
]

const EXPECT_STEPS = [
  { title: 'الإجابة عن السيناريوهات', text: 'سبعة مواقف قصيرة وواقعية، اختر ما ستفعله غالبًا.' },
  { title: 'تحليل النتائج', text: 'يتم تقييم الإجابات عبر ستة أبعاد سلوكية.' },
  { title: 'عرض النتائج', text: 'درجة واضحة ومستوى مخاطر وملخص مخصص.' },
]

const EXAMPLE_OUTCOMES = ['درجة الوعي المالي', 'مستوى المخاطر', 'ملخص ذكي', 'دعم العدالة']

export default function SimulationIntroPage() {
  const { navigate, resetSimulation, toast } = useApp()

  const start = () => {
    resetSimulation()
    navigate('simulation')
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-6">
        <Card className="anim-rise" pad="p-7">
          <Badge tone="teal" dot className="mb-4">
            الخطوة 1 من المسار
          </Badge>
          <h1 className="text-3xl font-semibold text-navy">محاكاة العميل المالية</h1>
          <p className="mt-3 max-w-2xl text-[15px] font-light leading-relaxed text-muted">
            تستخدم هذه المحاكاة سيناريوهات مالية واقعية لفهم طريقة اتخاذ قرارات المال. لا توجد إجابات صحيحة أو خاطئة، فالنظام يقيس السلوك المالي المحتمل وتساعد النتيجة في تصميم شروط تمويل أكثر عدالة.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            <Badge tone="info" className="px-3 py-1.5">
              <Clock size={13} /> الوقت المتوقع · 8-10 دقائق
            </Badge>
            <Badge tone="info" className="px-3 py-1.5">
              <ListChecks size={13} /> السيناريوهات · 7
            </Badge>
            <Badge tone="navy" className="px-3 py-1.5">
              <Lock size={13} /> خاص وسري
            </Badge>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button size="lg" icon={<PlayCircle size={18} />} onClick={start}>
              بدء التقييم
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() =>
                toast('يقيس SimuLend التفكير المالي عبر 6 أبعاد، والتفاصيل أدناه.', 'info')
              }
            >
              معرفة المزيد
            </Button>
          </div>
        </Card>

        <Card title="ما الذي تقيسه هذه المحاكاة" className="anim-rise" pad="p-6">
          <div className="stagger grid gap-3 sm:grid-cols-2">
            {MEASURES.map((m) => {
              const Icon = m.icon
              return (
                <div
                  key={m.label}
                  className="flex items-start gap-3 rounded-control border border-line bg-page p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-mint/50"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-white text-teal shadow-card">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-ink">{m.label}</span>
                    <span className="block text-xs font-light leading-relaxed text-muted">{m.text}</span>
                  </span>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-5">
          <p className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-teal-dark">
            <Lock size={16} className="mt-0.5 shrink-0" />
            جميع الإجابات مشفرة وتستخدم فقط لتوليد الرؤى. لا نشارك بياناتك مع أطراف خارجية.
          </p>
        </Card>
      </div>

      <div className="space-y-6">
        <Card title="ما المتوقع" className="anim-slide-right" pad="p-6">
          <ol className="space-y-0">
            {EXPECT_STEPS.map((step, i) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < EXPECT_STEPS.length - 1 && (
                  <span className="absolute right-[15px] top-8 h-[calc(100%-2rem)] w-px bg-line" />
                )}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{step.title}</span>
                  <span className="block text-xs font-light leading-relaxed text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Card>

        <Card title="أمثلة على النتائج" subtitle="ما الذي ستتضمنه شاشة النتائج" className="anim-slide-right" pad="p-6">
          <ul className="space-y-2.5">
            {EXAMPLE_OUTCOMES.map((o) => (
              <li key={o} className="flex items-center gap-2.5 text-sm font-light text-ink">
                <CheckCircle2 size={16} className="shrink-0 text-teal" />
                {o}
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-xs font-light leading-relaxed text-muted">
            <MessageSquareText size={14} className="mt-0.5 shrink-0 text-teal" />
            الملخص في هذا النموذج التجريبي يولد بمنطق واضح قائم على قواعد، أما النظام الإنتاجي فيستخدم نموذجًا مشرفًا مع عقد تفسير مماثل.
          </p>
        </Card>
      </div>
    </div>
  )
}
