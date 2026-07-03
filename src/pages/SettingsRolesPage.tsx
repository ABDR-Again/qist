import { useState } from 'react'
import { Check, Minus, Save } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import { pct } from '../lib/format'
import { useApp } from '../state'

/* Animated toggle switch */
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
          on ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  )
}

const ROLES = [
  { role: 'Relationship Manager', sim: true, qist: true, decide: false, settings: false },
  { role: 'Credit Officer', sim: true, qist: true, decide: true, settings: false },
  { role: 'Compliance / Rased', sim: false, qist: true, decide: false, settings: false },
  { role: 'Administrator', sim: true, qist: true, decide: true, settings: true },
]

const MODEL_WEIGHTS = [
  { label: 'Awareness Score', value: 40 },
  { label: 'Repayment Capacity', value: 35 },
  { label: 'Income Stability', value: 15 },
  { label: 'Existing Obligations', value: 10 },
]

const NOTIFICATIONS = [
  { key: 'qist', label: 'Qist deviation above threshold', hint: 'High priority — email + in-app' },
  { key: 'rased', label: 'Rased consistency alerts', hint: 'In-app, digest daily' },
  { key: 'docs', label: 'Document uploads & verifications', hint: 'In-app only' },
  { key: 'digest', label: 'Weekly portfolio digest', hint: 'Email, Mondays 9:00' },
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
        {/* Profile */}
        <Card title="Profile Settings" className="anim-rise">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Full name</label>
              <input defaultValue="Omar Farooq" className={inputClass} />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Role</label>
              <input defaultValue="Relationship Manager" className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-ink">Work email</label>
              <input defaultValue="omar.farooq@bank.demo" className={inputClass} />
            </div>
          </div>
        </Card>

        {/* Organization */}
        <Card title="Organization Preferences" className="anim-rise">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Currency</label>
              <select className={inputClass} defaultValue="PKR — Pakistani Rupee">
                <option>PKR — Pakistani Rupee</option>
                <option>SAR — Saudi Riyal</option>
                <option>USD — US Dollar</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Language</label>
              <select className={inputClass} defaultValue="English">
                <option>English</option>
                <option>اردو — Urdu</option>
                <option>العربية — Arabic</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Time zone</label>
              <select className={inputClass} defaultValue="Asia/Karachi (PKT)">
                <option>Asia/Karachi (PKT)</option>
                <option>Asia/Riyadh (AST)</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Date format</label>
              <select className={inputClass} defaultValue="DD MMM YYYY">
                <option>DD MMM YYYY</option>
                <option>MM/DD/YYYY</option>
              </select>
            </div>
          </div>
        </Card>
      </div>

      {/* Role permissions */}
      <Card title="Role Permissions" subtitle="Who can do what in the workflow" className="anim-rise" pad="p-3">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="px-4 py-3 text-left text-[11px] uppercase tracking-wider text-muted">Role</th>
                {['Run Simulation', 'Run Qist', 'Final Decision', 'Edit Settings'].map((h) => (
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
        {/* Notifications */}
        <Card title="Notification Settings" className="anim-rise">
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

        {/* Model & threshold */}
        <Card title="Model & Threshold" subtitle="Live — the review threshold feeds straight into the Qist engine" className="anim-rise">
          <label className="mb-1.5 flex justify-between text-sm font-semibold text-ink">
            Qist review threshold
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
            Deals whose fair-share deviation exceeds this limit are flagged for manual review.
            Default 12%.
          </p>

          <div className="mt-5 border-t border-line pt-4">
            <p className="mb-3 text-sm font-semibold text-ink">Decision model weights (production target)</p>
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
            Traditional split defaults · Bank 40% · Client 35% · Investor 25%
          </div>
        </Card>
      </div>

      <div className="anim-rise flex justify-end">
        <Button icon={<Save size={16} />} onClick={() => toast('Settings saved (demo). Threshold changes apply to the next Qist run.')}>
          Save changes
        </Button>
      </div>
    </div>
  )
}
