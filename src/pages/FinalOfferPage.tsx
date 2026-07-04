import { BadgeCheck, Download, PhoneCall, Scale } from 'lucide-react'
import Badge, { decisionTone, rasedTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import { MOCK_CUSTOMER } from '../data/mockCases'
import { monthlyPayment, pct, sar } from '../lib/format'
import { getRecommendation } from '../lib/recommendation'
import { PLAYERS } from '../lib/qist'
import { useApp } from '../state'
import { decisionLabel, playerLabel, rasedLabel, riskLabel } from '../lib/labels'

const CONDITIONS = [
  'إكمال التحقق من العنوان (إثبات السكن) قبل الصرف.',
  'التحقق من كشف الحساب البنكي لستة أشهر مقابل الدخل المعلن.',
  'تحصيل الأقساط عبر الخصم التلقائي من حساب الراتب.',
  'استمرار مراقبة راصد السلوكية طوال مدة التمويل.',
]

const NEXT_STEPS = [
  { title: 'قبول العرض', text: 'التوقيع رقميًا في تطبيق العميل أو في أي فرع.' },
  { title: 'التحقق النهائي', text: 'يتم فحص المستندات المتبقية خلال يوم عمل واحد.' },
  { title: 'الصرف', text: 'يتم إطلاق الأموال إلى الحساب المسجل خلال 48 ساعة.' },
]

export default function FinalOfferPage() {
  const { sim, qist, qistInput, toast } = useApp()

  const tenure = MOCK_CUSTOMER.requestedTenureMonths
  const rate = qistInput.expectedReturnRate
  const installment = monthlyPayment(qistInput.financingAmount, rate, tenure)

  const rec = getRecommendation({
    score: sim.score,
    riskLevel: sim.riskLevel,
    rasedStatus: sim.rased.status,
    maxDeviation: qist.maxDeviation,
    threshold: qist.threshold,
  })

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Card className="anim-rise" pad="p-7">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-control bg-teal text-white">
              <Scale size={20} />
            </span>
            <div>
              <p className="text-lg font-semibold text-navy">SimuLend + Qist</p>
              <p className="text-xs font-light text-muted">عرض تمويل عادل</p>
            </div>
          </div>
          <div className="text-left text-xs font-light text-muted">
            <p>المرجع · OFFER/CASE-2101/2026</p>
            <p>التاريخ · 03 يوليو 2026</p>
            <p>صالح لمدة · 14 يومًا</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div>
            <p className="text-sm font-light text-muted">أعدّ لـ</p>
            <p className="text-xl font-semibold text-ink">{MOCK_CUSTOMER.name}</p>
            <p className="text-xs font-light text-muted">
              {MOCK_CUSTOMER.id} · {MOCK_CUSTOMER.segment} · {MOCK_CUSTOMER.location}
            </p>
          </div>
          <Badge tone={decisionTone(rec.decision)} dot className="mr-auto px-3 py-1.5 text-sm">
            {decisionLabel(rec.decision)}
          </Badge>
        </div>

        <div className="stagger mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'المبلغ المعتمد', value: sar(qistInput.financingAmount) },
            { label: 'المدة', value: `${tenure} شهرًا` },
            { label: 'معدل الربح', value: `${rate}% سنويًا` },
            { label: 'القسط الشهري', value: `${sar(installment)} / شهر` },
          ].map((t) => (
            <div
              key={t.label}
              className="rounded-control border border-line bg-page p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:bg-mint/50"
            >
              <p className="text-xs font-light text-muted">{t.label}</p>
              <p className="mt-1 text-lg font-semibold text-navy">{t.value}</p>
            </div>
          ))}
        </div>
      </Card>

      <Card title="ملخص عدالة قسط" subtitle="كيف تتم مشاركة قيمة هذه الصفقة" className="anim-rise">
        <div className="grid gap-3 sm:grid-cols-3">
          {PLAYERS.map((p) => (
            <div key={p} className="rounded-control border border-line bg-page p-4 text-center">
              <p className="text-xs font-light text-muted">{playerLabel(p)}</p>
              <p className="mt-1 text-2xl font-semibold text-teal-dark">{pct(qist.fairShare[p])}</p>
              <p className="text-[11px] font-light text-muted">مقابل {pct(qist.traditionalSplit[p], 0)} تقليدي</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Badge tone={qist.flaggedForReview ? 'warning' : 'success'} dot>
            الانحراف {pct(qist.maxDeviation)} · {qist.flaggedForReview ? 'تمت مراجعته من مسؤول ائتمان' : 'ضمن الحد'}
          </Badge>
          <Badge tone={riskTone(sim.riskLevel)} dot>
            مخاطر {riskLabel(sim.riskLevel)}
          </Badge>
          <Badge tone={rasedTone(sim.rased.status)} dot>
            راصد {rasedLabel(sim.rased.status)}
          </Badge>
          <Badge tone="teal" dot>
            الوعي {sim.score}/100
          </Badge>
        </div>
      </Card>

      <Card title="سبب هذا القرار" className="anim-rise">
        <p className="text-[15px] font-light leading-relaxed text-muted">{rec.explanation}</p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card title="شروط هذا العرض" className="anim-rise">
          <ul className="space-y-2.5">
            {CONDITIONS.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-ink">
                <BadgeCheck size={16} className="mt-0.5 shrink-0 text-teal" />
                {c}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="ما الذي يحدث بعد ذلك" className="anim-rise">
          <ol className="space-y-4">
            {NEXT_STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{s.title}</span>
                  <span className="block text-xs font-light leading-relaxed text-muted">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="min-w-52 flex-1 text-sm font-light leading-relaxed text-teal-dark">
            جاهز للمتابعة؟ قبول العرض يبدأ التحقق النهائي، ولا يتم الصرف حتى تتحقق جميع الشروط أعلاه.
          </p>
          <Button icon={<BadgeCheck size={16} />} onClick={() => toast('تم قبول العرض وبدأ التحقق (تجريبي).')}>
            قبول العرض
          </Button>
          <Button
            variant="secondary"
            icon={<PhoneCall size={16} />}
            onClick={() => toast('تم طلب اتصال، وسيتواصل مستشار معك (تجريبي).', 'info')}
          >
            طلب اتصال
          </Button>
          <Button
            variant="ghost"
            icon={<Download size={16} />}
            onClick={() => toast('خطاب العرض جاهز للتنزيل في الوضع التجريبي.', 'info')}
          >
            تنزيل العرض
          </Button>
        </div>
      </Card>

      <p className="px-2 text-[11px] font-light leading-relaxed text-muted">
        ملاحظات مهمة: هذه وثيقة توضيحية مولدة بواسطة نموذج SimuLend + Qist التجريبي. تستخدم الأرقام صيغًا مبسطة للنموذج الأولي، ولا تشكل عرض تمويل ملزمًا أو حكمًا شرعيًا أو قرارًا ائتمانيًا.
      </p>
    </div>
  )
}
