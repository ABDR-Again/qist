import {
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  FileUp,
  PlayCircle,
  Scale,
} from 'lucide-react'
import Badge, { reviewTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import MetricCard from '../components/MetricCard'
import ScoreRing from '../components/ScoreRing'
import { CASES, CASE_TIMELINE, MOCK_CUSTOMER, NEXT_ACTIONS, RECENT_ACTIVITY } from '../data/mockCases'
import { initials, pct, sar } from '../lib/format'
import { useApp } from '../state'
import { commitmentLabel, playerLabel, reviewLabel, riskLabel } from '../lib/labels'

export default function Customer360Page() {
  const { state, sim, qistInput, qist, navigate, toast } = useApp()

  const record = CASES.find((c) => c.id === state.selectedCaseId) ?? CASES[0]
  const isDemoCustomer = record.customer === MOCK_CUSTOMER.name

  return (
    <div className="space-y-6">
      <Card className="anim-rise" pad="p-6">
        <div className="flex flex-wrap items-center gap-5">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy text-lg font-semibold text-white">
            {initials(record.customer)}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold text-navy">{record.customer}</h1>
              <Badge tone={reviewTone(record.reviewState)}>{reviewLabel(record.reviewState)}</Badge>
            </div>
            <p className="mt-0.5 text-sm font-light text-muted">
              {record.id} · {isDemoCustomer ? MOCK_CUSTOMER.id : 'CUST-••••••'} ·{' '}
              {isDemoCustomer ? `${MOCK_CUSTOMER.segment} · ${MOCK_CUSTOMER.location}` : 'شريحة موظفين براتب'}
            </p>
          </div>
          <div className="mr-auto flex flex-wrap gap-2.5">
            <Button size="sm" icon={<Scale size={15} />} onClick={() => navigate('qist-results')}>
              فتح قسط
            </Button>
            <Button size="sm" variant="secondary" icon={<PlayCircle size={15} />} onClick={() => navigate('sim-results')}>
              مراجعة المحاكاة
            </Button>
            <Button size="sm" variant="secondary" icon={<FileUp size={15} />} onClick={() => navigate('documents')}>
              رفع المستندات
            </Button>
            <Button size="sm" variant="navy" icon={<BadgeCheck size={15} />} onClick={() => navigate('dashboard')}>
              الانتقال إلى القرار
            </Button>
          </div>
        </div>
      </Card>

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="المبلغ المطلوب"
          value={sar(MOCK_CUSTOMER.requestedAmount)}
          icon={<Banknote size={18} />}
          tone="teal"
          sub={`تاريخ الطلب ${MOCK_CUSTOMER.appliedDate}`}
        />
        <MetricCard
          label="المدة"
          value={`${MOCK_CUSTOMER.requestedTenureMonths} شهرًا`}
          icon={<CalendarDays size={18} />}
          tone="info"
          sub="فترة السداد المطلوبة"
        />
        <MetricCard
          label="مبلغ قسط الحالي"
          value={sar(qistInput.financingAmount)}
          icon={<Scale size={18} />}
          tone={qist.flaggedForReview ? 'warning' : 'success'}
          sub={`الانحراف ${pct(qist.maxDeviation)} مقابل حد ${pct(qist.threshold, 0)}`}
        />
        <Card hover pad="p-5" className="flex items-center gap-4">
          <ScoreRing value={record.score} size={72} stroke={7} suffix="" />
          <div>
            <p className="text-[13px] font-light text-muted">درجة الوعي</p>
            <Badge tone={riskTone(record.riskLevel)} dot className="mt-1">
              {riskLabel(record.riskLevel)}
            </Badge>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-4">
          <Card title="الهوية والعمل" className="anim-rise">
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {[
                ['الهوية الوطنية', isDemoCustomer ? MOCK_CUSTOMER.cnic : '•••••-•••••••-•'],
                ['الهاتف', isDemoCustomer ? MOCK_CUSTOMER.phone : '+966 ••• ••• ••••'],
                ['البريد الإلكتروني', isDemoCustomer ? MOCK_CUSTOMER.email : 'مخفي في العرض التجريبي'],
                ['جهة العمل', isDemoCustomer ? MOCK_CUSTOMER.employer : 'جهة عمل خاصة'],
                ['مدة العمل', isDemoCustomer ? MOCK_CUSTOMER.tenureAtEmployer : 'أكثر من سنتين'],
                ['الشريحة', MOCK_CUSTOMER.segment],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-line/60 pb-2.5 last:border-b-0 sm:last:border-b sm:[&:nth-last-child(-n+2)]:border-b-0">
                  <dt className="font-light text-muted">{label}</dt>
                  <dd className="text-left font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card title="لمحة الدخل" className="anim-rise">
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <div className="flex justify-between gap-4">
                <dt className="font-light text-muted">الدخل المعلن</dt>
                <dd className="font-semibold text-ink">{MOCK_CUSTOMER.income}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-light text-muted">استقرار الدخل</dt>
                <dd className="font-semibold text-success">مرتفع · راتب</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-light text-muted">الالتزامات القائمة</dt>
                <dd className="font-semibold text-ink">منخفضة · خطة خدمات واحدة</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-light text-muted">مؤشر الالتزام</dt>
                <dd className="font-semibold text-ink">
                  {commitmentLabel(sim.commitment.label)} · {sim.commitment.value}/100
                </dd>
              </div>
            </dl>
          </Card>

          <Card title="ملخص آخر معاملة" subtitle="المدخلات المستخدمة في أحدث تشغيل لقسط" className="anim-rise">
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {[
                ['مبلغ التمويل', sar(qistInput.financingAmount)],
                ['تقسيم رأس المال', `${playerLabel('Bank')} ${qistInput.bankShare}% · ${playerLabel('Investor')} ${qistInput.investorShare}%`],
                ['العائد المتوقع', `${qistInput.expectedReturnRate}%`],
                ['مخاطر/التزام العميل', `${qistInput.clientRisk.toFixed(2)} / ${qistInput.clientCommitment.toFixed(2)}`],
                ['مجمع العائد', sar(qist.returnPool)],
                ['أكبر انحراف', pct(qist.maxDeviation)],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                  <dt className="font-light text-muted">{label}</dt>
                  <dd className="text-left font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 border-t border-line pt-3.5">
              <Badge tone={qist.flaggedForReview ? 'warning' : 'success'} dot>
                {qist.flaggedForReview ? 'معلّم للمراجعة' : 'ضمن الحد'}
              </Badge>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title="الجدول الزمني للحالة" className="anim-slide-right">
            <ul className="space-y-0">
              {CASE_TIMELINE.map((item, i) => (
                <li key={item.title} className="relative flex gap-3.5 pb-5 last:pb-0">
                  {i < CASE_TIMELINE.length - 1 && (
                    <span className="absolute right-[5px] top-4 h-full w-px bg-line" />
                  )}
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${item.done ? 'bg-teal' : 'dot-pulse bg-gold'}`}
                  />
                  <span>
                    <span className={`block text-sm ${item.done ? 'font-semibold text-ink' : 'font-semibold text-gold'}`}>
                      {item.title}
                    </span>
                    <span className="block text-[11px] font-light text-muted/80">{item.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="الإجراءات التالية" className="anim-slide-right">
            <ul className="space-y-2.5">
              {NEXT_ACTIONS.map((a) => (
                <li key={a} className="flex items-start gap-2.5 text-sm font-light leading-relaxed text-ink">
                  <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-teal" />
                  {a}
                </li>
              ))}
            </ul>
            <Button
              size="sm"
              variant="secondary"
              full
              className="mt-4"
              onClick={() => toast('تم إسناد الإجراءات إلى Ohtman saeed (تجريبي).', 'info')}
            >
              إسناد الكل إليّ
            </Button>
          </Card>

          <Card title="النشاط الأخير" className="anim-slide-right">
            <ul className="space-y-3">
              {RECENT_ACTIVITY.slice(0, 3).map((item) => (
                <li key={item.title} className="text-sm">
                  <span className="font-semibold text-ink">{item.title}</span>
                  <span className="block text-xs font-light text-muted">{item.time}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
