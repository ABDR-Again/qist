import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Clock, Info, Save, Sparkles } from 'lucide-react'
import Badge from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import { MEASURED_DIMENSIONS, SCENARIOS } from '../data/scenarios'
import { MOCK_CUSTOMER } from '../data/mockCases'
import { initials } from '../lib/format'
import { useApp } from '../state'

export default function CustomerSimulationPage() {
  const { state, setAnswer, completeSimulation, toast } = useApp()
  const [current, setCurrent] = useState(0)

  const scenario = SCENARIOS[current]
  const selected = state.answers[current]
  const answeredCount = state.answers.filter((a) => a !== null).length
  const progress = (answeredCount / SCENARIOS.length) * 100
  const remainingMinutes = Math.max(1, Math.round((SCENARIOS.length - answeredCount) * 1.3))
  const isLast = current === SCENARIOS.length - 1

  const next = () => {
    if (selected === null) return
    if (isLast) {
      completeSimulation()
    } else {
      setCurrent((c) => c + 1)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">
      <div className="space-y-5">
        <Card pad="p-5" className="anim-rise">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
              {initials(MOCK_CUSTOMER.name)}
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-ink">{MOCK_CUSTOMER.name}</p>
              <p className="text-xs font-light text-muted">
                {MOCK_CUSTOMER.id} · {MOCK_CUSTOMER.segment} · {MOCK_CUSTOMER.location}
              </p>
            </div>
            <Badge tone="info" className="mr-auto px-3 py-1.5">
              <Clock size={13} /> حوالي {remainingMinutes} دقيقة متبقية
            </Badge>
          </div>

          <div className="mt-5 flex items-center gap-1.5">
            {SCENARIOS.map((s, i) => {
              const answered = state.answers[i] !== null
              const isCurrent = i === current
              return (
                <button
                  key={s.id}
                  onClick={() => (answered || i <= answeredCount ? setCurrent(i) : undefined)}
                  aria-label={`السيناريو ${i + 1}`}
                  className={`press flex h-8 flex-1 items-center justify-center rounded-full text-xs font-semibold transition-all duration-300 ${
                    isCurrent
                      ? 'bg-teal text-white shadow-card'
                      : answered
                        ? 'bg-mint text-teal-dark hover:bg-teal/20'
                        : 'bg-ink/5 text-muted'
                  }`}
                >
                  {answered && !isCurrent ? <Check size={14} /> : i + 1}
                </button>
              )
            })}
          </div>
          <div className="mt-3">
            <ProgressBar value={progress} height="h-1.5" />
            <p className="mt-1.5 text-xs font-light text-muted">
              تمت الإجابة عن {answeredCount} من {SCENARIOS.length} سيناريوهات
            </p>
          </div>
        </Card>

        <Card key={scenario.id} pad="p-6" className="anim-rise">
          <Badge tone="teal" className="mb-3">
            السيناريو {current + 1} من {SCENARIOS.length}
          </Badge>
          <h2 className="text-xl font-semibold text-ink">{scenario.title}</h2>
          <p className="mt-2 text-[15px] font-light leading-relaxed text-muted">{scenario.situation}</p>

          <div className="mt-5 space-y-2.5">
            {scenario.options.map((option, i) => {
              const active = selected === i
              return (
                <button
                  key={option.id}
                  onClick={() => setAnswer(current, i)}
                  className={`press group flex w-full items-start gap-3.5 rounded-control border p-4 text-right transition-all duration-200 ${
                    active
                      ? 'border-teal bg-mint/70 shadow-card'
                      : 'border-line bg-white hover:-translate-y-0.5 hover:border-teal/40 hover:bg-page'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-200 ${
                      active ? 'bg-teal text-white' : 'bg-ink/5 text-muted group-hover:bg-teal/15 group-hover:text-teal-dark'
                    }`}
                  >
                    {active ? <Check size={16} className="anim-pop" /> : option.id}
                  </span>
                  <span className={`pt-1 text-sm leading-relaxed ${active ? 'font-semibold text-ink' : 'font-light text-ink'}`}>
                    {option.text}
                  </span>
                </button>
              )
            })}
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs font-light leading-relaxed text-muted">
            <Info size={14} className="mt-0.5 shrink-0 text-teal" />
            لا توجد إجابات صحيحة أو خاطئة. يقيس النظام السلوك المالي المحتمل، فاختر ما ستفعله بشكل واقعي.
          </p>
        </Card>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            icon={<ChevronRight size={16} />}
            disabled={current === 0}
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          >
            السابق
          </Button>
          <Button
            variant="ghost"
            icon={<Save size={16} />}
            onClick={() => toast('تم حفظ التقدم في الوضع التجريبي.', 'info')}
          >
            حفظ التقدم
          </Button>
          <Button
            className="mr-auto"
            iconRight={isLast ? <Sparkles size={16} /> : <ChevronLeft size={16} />}
            disabled={selected === null}
            onClick={next}
          >
            {isLast ? 'إنهاء وتوليد النتائج' : 'التالي'}
          </Button>
        </div>
      </div>

      <div className="space-y-5">
        <Card title="ما الذي نقيسه" className="anim-slide-right" pad="p-6">
          <ul className="space-y-3.5">
            {MEASURED_DIMENSIONS.map((d) => (
              <li key={d.label} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal" />
                <span>
                  <span className="block text-sm font-semibold text-ink">{d.label}</span>
                  <span className="block text-xs font-light text-muted">{d.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="anim-slide-right border-teal/25 bg-mint/50" pad="p-5">
          <p className="text-sm font-light leading-relaxed text-teal-dark">
            تبني إجاباتك <span className="font-semibold">بصمة ائتمانية سلوكية</span> يستخدمها راصد لاحقًا لاكتشاف عدم الاتساق.
          </p>
        </Card>
      </div>
    </div>
  )
}
