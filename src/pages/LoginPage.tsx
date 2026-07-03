import { ArrowRight, Fingerprint, Scale, ShieldCheck } from 'lucide-react'
import Button from '../components/Button'
import Badge from '../components/Badge'
import ProgressBar from '../components/ProgressBar'
import ScoreRing from '../components/ScoreRing'
import { useApp } from '../state'

export default function LoginPage() {
  const { navigate } = useApp()
  const signIn = () => navigate('home')

  return (
    <div className="grid min-h-screen bg-page lg:grid-cols-2">
      {/* Left: sign-in form */}
      <div className="flex items-center justify-center px-6 py-12">
        <div className="anim-rise w-full max-w-md">
          {/* Logo */}
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-control bg-teal text-white shadow-card">
              <Scale size={21} />
            </span>
            <span>
              <span className="block text-lg font-semibold leading-tight text-navy">
                SimuLend + Qist
              </span>
              <span className="block text-xs font-light text-muted">Employee Access Portal</span>
            </span>
          </div>

          <h1 className="text-3xl font-semibold text-ink">Welcome back</h1>
          <p className="mt-1.5 font-light text-muted">
            Sign in to review simulations, run the Qist engine and manage cases.
          </p>

          <form
            className="mt-8 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              signIn()
            }}
          >
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
                Work email
              </label>
              <input
                id="email"
                type="email"
                defaultValue="omar.farooq@bank.demo"
                className="w-full rounded-control border border-line bg-white px-4 py-2.5 text-sm outline-none transition-all duration-200 focus:border-teal/60 focus:ring-2 focus:ring-teal/15"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-ink">
                Password
              </label>
              <input
                id="password"
                type="password"
                defaultValue="demo-password"
                className="w-full rounded-control border border-line bg-white px-4 py-2.5 text-sm outline-none transition-all duration-200 focus:border-teal/60 focus:ring-2 focus:ring-teal/15"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex cursor-pointer items-center gap-2 font-light text-muted">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded" />
                Remember me
              </label>
              <button
                type="button"
                onClick={signIn}
                className="font-semibold text-teal transition-colors hover:text-teal-dark"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" full size="lg" iconRight={<ArrowRight size={17} />}>
              Sign in to Portal
            </Button>
            <Button
              type="button"
              variant="secondary"
              full
              size="lg"
              icon={<Fingerprint size={17} />}
              onClick={signIn}
            >
              SSO / Employee Access
            </Button>
          </form>

          <p className="mt-6 flex items-start gap-2 text-xs font-light leading-relaxed text-muted">
            <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal" />
            Protected by bank-grade encryption. This is a demo environment — no real credentials
            are required or stored.
          </p>
        </div>
      </div>

      {/* Right: trust panel */}
      <div className="relative hidden items-center justify-center overflow-hidden bg-navy px-10 lg:flex">
        {/* Decorative rings */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full border border-white/10" />

        <div className="relative w-full max-w-md">
          <p className="anim-rise text-sm font-light uppercase tracking-[0.2em] text-white/60">
            Fair · Transparent · Explainable
          </p>
          <h2 className="anim-rise mt-3 text-3xl font-semibold leading-snug text-white" style={{ animationDelay: '0.08s' }}>
            One workflow from financial awareness to a fair financing decision.
          </h2>

          {/* SimuLend preview card */}
          <div
            className="anim-float mt-10 rounded-card border border-white/10 bg-white p-5 shadow-lift"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">SimuLend · Financial Awareness</p>
              <Badge tone="teal" dot>
                Live demo
              </Badge>
            </div>
            <div className="mt-3 flex items-center gap-5">
              <ScoreRing value={84} size={92} stroke={8} />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-ink">Ahmed Khan</p>
                <p className="font-light text-muted">Risk level · Moderate-Low</p>
                <p className="font-light text-muted">Rased status · Clear</p>
              </div>
            </div>
          </div>

          {/* Qist preview card */}
          <div
            className="anim-float ml-8 mt-5 rounded-card border border-white/10 bg-white p-5 shadow-lift"
            style={{ animationDelay: '1.1s' }}
          >
            <p className="text-sm font-semibold text-ink">Qist · Fair Share Allocation</p>
            <div className="mt-3 space-y-2.5">
              {[
                { label: 'Bank', value: 26 },
                { label: 'Client', value: 41 },
                { label: 'Investor', value: 33 },
              ].map((row) => (
                <div key={row.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-light text-muted">{row.label}</span>
                    <span className="font-semibold text-ink">{row.value}%</span>
                  </div>
                  <ProgressBar value={row.value} height="h-1.5" />
                </div>
              ))}
            </div>
          </div>

          <p className="anim-rise mt-8 text-xs font-light leading-relaxed text-white/60" style={{ animationDelay: '0.3s' }}>
            SimuLend scores decision-making, not just history. Qist checks that the value each
            party receives matches what they actually contribute.
          </p>
        </div>
      </div>
    </div>
  )
}
