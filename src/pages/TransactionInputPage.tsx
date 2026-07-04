import { useMemo, useState } from 'react'
import { AlertTriangle, Loader2, Scale, Zap } from 'lucide-react'
import Badge, { rasedTone, riskTone } from '../components/Badge'
import Button from '../components/Button'
import Card from '../components/Card'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'
import { pct } from '../lib/format'
import { commitmentLabel, playerLabel, rasedLabel, riskLabel } from '../lib/labels'
import type { Player } from '../types'

export default function TransactionInputPage() {
  const { sim, qistInput, runQist, state } = useApp()

  const [amount, setAmount] = useState(qistInput.financingAmount)
  const [bankShare, setBankShare] = useState(qistInput.bankShare)
  const [investorShare, setInvestorShare] = useState(qistInput.investorShare)
  const [clientRisk, setClientRisk] = useState(qistInput.clientRisk)
  const [clientCommitment, setClientCommitment] = useState(qistInput.clientCommitment)
  const [expectedReturn, setExpectedReturn] = useState(qistInput.expectedReturnRate)
  const [realizedReturn, setRealizedReturn] = useState(qistInput.realizedReturnRate ?? 0)
  const [tradBank, setTradBank] = useState(qistInput.traditionalSplit.Bank * 100)
  const [tradClient, setTradClient] = useState(qistInput.traditionalSplit.Client * 100)
  const [tradInvestor, setTradInvestor] = useState(qistInput.traditionalSplit.Investor * 100)
  const [computing, setComputing] = useState(false)

  const errors = useMemo(() => {
    const list: string[] = []
    if (Math.abs(bankShare + investorShare - 100) > 0.001)
      list.push('يجب أن يساوي مجموع حصة البنك وحصة المستثمر 100.')
    if (!(amount > 0)) list.push('يجب أن يكون مبلغ التمويل أكبر من 0.')
    if (realizedReturn === 0 && !(expectedReturn > 0))
      list.push('يجب أن يكون العائد المتوقع أكبر من 0 عندما يكون العائد الفعلي 0.')
    if (clientRisk < 0.1 || clientRisk > 0.9) list.push('يجب أن تكون مخاطر العميل بين 0.1 و0.9.')
    if (clientCommitment < 0.3 || clientCommitment > 1)
      list.push('يجب أن يكون التزام العميل بين 0.3 و1.0.')
    if (Math.abs(tradBank + tradClient + tradInvestor - 100) > 0.001)
      list.push('يجب أن يكون مجموع التقسيم التقليدي 100.')
    return list
  }, [amount, bankShare, investorShare, clientRisk, clientCommitment, expectedReturn, realizedReturn, tradBank, tradClient, tradInvestor])

  const valid = errors.length === 0

  const submit = () => {
    if (!valid || computing) return
    setComputing(true)
    window.setTimeout(() => {
      const traditionalSplit: Record<Player, number> = {
        Bank: tradBank / 100,
        Client: tradClient / 100,
        Investor: tradInvestor / 100,
      }
      runQist({
        financingAmount: amount,
        bankShare,
        investorShare,
        clientRisk,
        clientCommitment,
        expectedReturnRate: expectedReturn,
        realizedReturnRate: realizedReturn,
        traditionalSplit,
      })
    }, 900)
  }

  const inputClass =
    'w-full rounded-control border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-all duration-200 focus:border-teal/60 focus:ring-2 focus:ring-teal/15'

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
      <div className="space-y-5">
        <Card className="anim-rise" pad="p-6">
          <h1 className="text-xl font-semibold text-navy">إدخال المعاملة</h1>
          <p className="mt-1 text-sm font-light text-muted">
            أدخل معايير الصفقة قبل تشغيل محرك العدالة قسط. يتم تعبئة المخاطر والالتزام مسبقًا من نتيجة SimuLend.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-ink">مبلغ التمويل (SAR)</label>
              <input
                type="number"
                min={0}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">حصة البنك %</label>
              <input
                type="number"
                min={0}
                max={100}
                value={bankShare}
                onChange={(e) => setBankShare(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center justify-between text-sm font-semibold text-ink">
                حصة المستثمر %
                <button
                  type="button"
                  onClick={() => setInvestorShare(Math.max(0, 100 - bankShare))}
                  className="text-xs font-semibold text-teal transition-colors hover:text-teal-dark"
                >
                  موازنة إلى 100%
                </button>
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={investorShare}
                onChange={(e) => setInvestorShare(Number(e.target.value))}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 flex justify-between text-sm font-semibold text-ink">
                مخاطر العميل <span className="text-teal-dark">{clientRisk.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.01}
                value={clientRisk}
                onChange={(e) => setClientRisk(Number(e.target.value))}
                className="w-full"
              />
              <p className="mt-1 text-xs font-light text-muted">
                مشتقة من درجة الوعي {sim.score} · النطاق 0.1-0.9
              </p>
            </div>
            <div>
              <label className="mb-1.5 flex justify-between text-sm font-semibold text-ink">
                التزام العميل <span className="text-teal-dark">{clientCommitment.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.3}
                max={1}
                step={0.01}
                value={clientCommitment}
                onChange={(e) => setClientCommitment(Number(e.target.value))}
                className="w-full"
              />
              <p className="mt-1 text-xs font-light text-muted">
                مشتق من مؤشر الالتزام {sim.commitment.value} · النطاق 0.3-1.0
              </p>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">العائد المتوقع %</label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">العائد الفعلي %</label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={realizedReturn}
                onChange={(e) => setRealizedReturn(Number(e.target.value))}
                className={inputClass}
              />
              <p className="mt-1 text-xs font-light text-muted">0 = قبل الصفقة، ويستخدم العائد المتوقع</p>
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-5">
            <p className="text-sm font-semibold text-ink">افتراضات التقسيم التقليدي</p>
            <p className="text-xs font-light text-muted">
              التوزيع المرجعي الذي يقارنه قسط (البنك 40 · العميل 35 · المستثمر 25).
            </p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                { label: `${playerLabel('Bank')} %`, value: tradBank, set: setTradBank },
                { label: `${playerLabel('Client')} %`, value: tradClient, set: setTradClient },
                { label: `${playerLabel('Investor')} %`, value: tradInvestor, set: setTradInvestor },
              ].map((f) => (
                <div key={f.label}>
                  <label className="mb-1.5 block text-xs font-semibold text-muted">{f.label}</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={f.value}
                    onChange={(e) => f.set(Number(e.target.value))}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </div>

          {errors.length > 0 && (
            <div className="anim-fade mt-5 rounded-control border border-danger/30 bg-danger-soft p-4">
              <p className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-danger">
                <AlertTriangle size={15} /> يرجى الإصلاح قبل تشغيل قسط
              </p>
              <ul className="list-inside list-disc space-y-1 text-xs font-light text-danger">
                {errors.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              disabled={!valid || computing}
              onClick={submit}
              icon={computing ? <Loader2 size={18} className="animate-spin" /> : <Zap size={18} />}
            >
              {computing ? 'جارٍ احتساب الائتلافات...' : 'تشغيل محرك قسط'}
            </Button>
            <p className="text-xs font-light text-muted">
              حد المراجعة · {pct(state.reviewThreshold, 0)} (قابل للتعديل في الإعدادات)
            </p>
          </div>
        </Card>

        <Card className="anim-rise border-teal/25 bg-mint/50" pad="p-5">
          <p className="text-sm font-light leading-relaxed text-teal-dark">
            <span className="font-semibold">نصيحة تجريبية:</span> الافتراضات الافتراضية (البنك 40 / المستثمر 60) تنتج انحرافًا أعلى من حد المراجعة، وهذا مفيد لعرض التنبيه. جرّب البنك 60 / المستثمر 40 لرؤية توزيع ضمن الحد وقابل للموافقة.
          </p>
        </Card>
      </div>

      <div className="space-y-5">
        <Card title="ملخص العميل" subtitle="من تقييم SimuLend" className="anim-slide-right" pad="p-6">
          <div className="flex items-center gap-5">
            <ScoreRing value={sim.score} size={100} stroke={9} label="الدرجة" />
            <div className="space-y-2">
              <p className="font-semibold text-ink">{sim.customerName}</p>
              <Badge tone={riskTone(sim.riskLevel)} dot>
                مخاطر {riskLabel(sim.riskLevel)}
              </Badge>
              <div>
                <Badge tone={rasedTone(sim.rased.status)} dot>
                  راصد {rasedLabel(sim.rased.status)}
                </Badge>
              </div>
            </div>
          </div>
          <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="font-light text-muted">الالتزام</dt>
              <dd className="font-semibold text-ink">
                {commitmentLabel(sim.commitment.label)} · {sim.commitment.value}/100
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-light text-muted">مخاطر العميل المشتقة</dt>
              <dd className="font-semibold text-ink">{clientRisk.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="font-light text-muted">الالتزام المشتق</dt>
              <dd className="font-semibold text-ink">{clientCommitment.toFixed(2)}</dd>
            </div>
          </dl>
        </Card>

        <Card className="anim-slide-right" pad="p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-sky-soft text-info">
              <Scale size={18} />
            </span>
            <p className="text-sm font-light leading-relaxed text-muted">
              سيقيّم قسط جميع أوامر الائتلاف الستة بين البنك والعميل والمستثمر، ويقارن توزيع شابلي الدقيق بالتقسيم التقليدي.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
