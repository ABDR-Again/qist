import { useState } from 'react'
import { Check, Minus, Save } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import { pct } from '../lib/format'
import { EMPLOYEE_NAME, EMPLOYEE_ROLE } from '../lib/labels'
import { useApp } from '../state'

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`press relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${on ? 'bg-teal' : 'bg-ink/15'}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-card transition-transform duration-300 ${
          on ? '-translate-x-[22px]' : '-translate-x-0.5'
        }`}
      />
    </button>
  )
}

const ROLES = [
  { role: 'مدير العلاقات', sim: true, qist: true, decide: false, settings: false },
  { role: 'مسؤول الائتمان', sim: true, qist: true, decide: true, settings: false },
  { role: 'الامتثال / راصد', sim: false, qist: true, decide: false, settings: false },
  { role: 'المسؤول', sim: true, qist: true, decide: true, settings: true },
]

const MODEL_WEIGHTS = [
  { label: 'درجة الوعي', value: 40 },
  { label: 'القدرة على السداد', value: 35 },
  { label: 'استقرار الدخل', value: 15 },
  { label: 'الالتزامات القائمة', value: 10 },
]

const NOTIFICATIONS = [
  { key: 'qist', label: 'انحراف قسط أعلى من الحد', hint: 'أولوية عالية، بريد إلكتروني + داخل التطبيق' },
  { key: 'rased', label: 'تنبيهات اتساق راصد', hint: 'داخل التطبيق، ملخص يومي' },
  { key: 'docs', label: 'رفع المستندات والتحقق منها', hint: 'داخل التطبيق فقط' },
  { key: 'digest', label: 'ملخص المحفظة الأسبوعي', hint: 'بريد إلكتروني، الاثنين 9:00' },
]

export default function SettingsRolesPage() {
  const { state, setThreshold, toast } = useApp()
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    qist: true,
    rased: true,
    docs: false,
    digest: true,
  })

  const inputClass =
    'w-full rounded-control border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-all duration-200 focus:border-teal/60 focus:ring-2 focus:ring-teal/15'

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="إعدادات الملف الشخصي" className="anim-rise">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">الاسم الكامل</label>
              <input defaultValue={EMPLOYEE_NAME} className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">الدور</label>
              <input defaultValue={EMPLOYEE_ROLE} className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-ink">بريد العمل</label>
              <input defaultValue="ohtman.saeed@bank.demo" className={inputClass} />
            </div>
          </div>
        </Card>

        <Card title="تفضيلات المؤسسة" className="anim-rise">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">العملة</label>
              <select className={inputClass} defaultValue="SAR — Saudi Riyal">
                <option>SAR — Saudi Riyal</option>
                <option>USD — US Dollar</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">اللغة</label>
              <select className={inputClass} defaultValue="العربية — Arabic">
                <option>العربية — Arabic</option>
                <option>English</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">المنطقة الزمنية</label>
              <select className={inputClass} defaultValue="Asia/Riyadh (AST)">
                <option>Asia/Riyadh (AST)</option>
                <option>UTC</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">تنسيق التاريخ</label>
              <select className={inputClass} defaultValue="DD MMM YYYY">
                <option>DD MMM YYYY</option>
                <option>YYYY/MM/DD</option>
              </select>
            </div>
          </div>
        </Card>
      </div>

      <Card title="صلاحيات الأدوار" subtitle="من يستطيع تنفيذ كل خطوة في المسار" className="anim-rise" pad="p-3">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="px-4 py-3 text-right text-[11px] uppercase tracking-wider text-muted">الدور</th>
                {['تشغيل المحاكاة', 'تشغيل قسط', 'القرار النهائي', 'تعديل الإعدادات'].map((h) => (
                  <th key={h} className="px-4 py-3 text-center text-[11px] uppercase tracking-wider text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROLES.map((r) => (
                <tr key={r.role} className="border-b border-line/70 transition-colors last:border-b-0 hover:bg-page">
                  <td className="px-4 py-3.5 font-semibold text-ink">{r.role}</td>
                  {[r.sim, r.qist, r.decide, r.settings].map((allowed, i) => (
                    <td key={i} className="px-4 py-3.5 text-center">
                      {allowed ? (
                        <Check size={16} className="inline text-success" />
                      ) : (
                        <Minus size={16} className="inline text-muted/50" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="إعدادات الإشعارات" className="anim-rise">
          <ul className="space-y-4">
            {NOTIFICATIONS.map((n) => (
              <li key={n.key} className="flex items-center justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold text-ink">{n.label}</span>
                  <span className="block text-xs font-light text-muted">{n.hint}</span>
                </span>
                <Toggle on={toggles[n.key]} onChange={(v) => setToggles((t) => ({ ...t, [n.key]: v }))} />
              </li>
            ))}
          </ul>
        </Card>

        <Card title="النموذج والحدود" subtitle="مباشر، حد المراجعة يغذي محرك قسط فورًا" className="anim-rise">
          <label className="mb-1.5 flex justify-between text-sm font-semibold text-ink">
            حد مراجعة قسط
            <span className="text-teal-dark">{pct(state.reviewThreshold, 0)}</span>
          </label>
          <input
            type="range"
            min={0.05}
            max={0.25}
            step={0.01}
            value={state.reviewThreshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
            className="w-full"
          />
          <p className="mt-1.5 text-xs font-light leading-relaxed text-muted">
            الصفقات التي يتجاوز انحراف حصتها العادلة هذا الحد تُعلّم للمراجعة اليدوية. الافتراضي 12%.
          </p>

          <div className="mt-5 border-t border-line pt-4">
            <p className="mb-3 text-sm font-semibold text-ink">أوزان نموذج القرار (هدف الإنتاج)</p>
            <div className="space-y-3">
              {MODEL_WEIGHTS.map((w) => (
                <div key={w.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-light text-muted">{w.label}</span>
                    <span className="font-semibold text-ink">{w.value}%</span>
                  </div>
                  <ProgressBar value={w.value} height="h-1.5" tone="navy" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-line pt-4 text-xs font-light text-muted">
            افتراضات التقسيم التقليدي · البنك 40% · العميل 35% · المستثمر 25%
          </div>
        </Card>
      </div>

      <div className="anim-rise flex justify-end">
        <Button icon={<Save size={16} />} onClick={() => toast('تم حفظ الإعدادات (تجريبي). تغييرات الحد تطبق على تشغيل قسط التالي.')}>
          حفظ التغييرات
        </Button>
      </div>
    </div>
  )
}
