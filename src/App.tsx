import { useEffect } from 'react'
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react'
import AppShell from './components/AppShell'
import { AppProvider, useApp } from './state'
import type { Route, Toast } from './types'

import LoginPage from './pages/LoginPage'
import HomePage from './pages/HomePage'
import SimulationIntroPage from './pages/SimulationIntroPage'
import CustomerSimulationPage from './pages/CustomerSimulationPage'
import SimulationResultsPage from './pages/SimulationResultsPage'
import TransactionInputPage from './pages/TransactionInputPage'
import QistResultsPage from './pages/QistResultsPage'
import EmployeeDashboardPage from './pages/EmployeeDashboardPage'
import CustomerReportPage from './pages/CustomerReportPage'
import RasedMonitoringPage from './pages/RasedMonitoringPage'
import CasesPage from './pages/CasesPage'
import Customer360Page from './pages/Customer360Page'
import DocumentKycPage from './pages/DocumentKycPage'
import AlertsCenterPage from './pages/AlertsCenterPage'
import ReportsAnalyticsPage from './pages/ReportsAnalyticsPage'
import SettingsRolesPage from './pages/SettingsRolesPage'
import FinalOfferPage from './pages/FinalOfferPage'

const TITLES: Record<Exclude<Route, 'login'>, string> = {
  home: 'Home',
  'sim-intro': 'Customer Financial Simulation',
  simulation: 'Simulation in Progress',
  'sim-results': 'Simulation Results',
  transaction: 'Transaction Input',
  'qist-results': 'Qist Engine Results',
  dashboard: 'Decision Dashboard',
  'customer-report': 'Customer Report',
  rased: 'Rased Monitoring',
  cases: 'Cases',
  'customer-360': 'Customer 360',
  documents: 'Documents & KYC',
  alerts: 'Notifications & Alerts',
  reports: 'Reports & Analytics',
  settings: 'Settings & Roles',
  'final-offer': 'Final Offer',
}

function Page({ route }: { route: Exclude<Route, 'login'> }) {
  switch (route) {
    case 'home':
      return <HomePage />
    case 'sim-intro':
      return <SimulationIntroPage />
    case 'simulation':
      return <CustomerSimulationPage />
    case 'sim-results':
      return <SimulationResultsPage />
    case 'transaction':
      return <TransactionInputPage />
    case 'qist-results':
      return <QistResultsPage />
    case 'dashboard':
      return <EmployeeDashboardPage />
    case 'customer-report':
      return <CustomerReportPage />
    case 'rased':
      return <RasedMonitoringPage />
    case 'cases':
      return <CasesPage />
    case 'customer-360':
      return <Customer360Page />
    case 'documents':
      return <DocumentKycPage />
    case 'alerts':
      return <AlertsCenterPage />
    case 'reports':
      return <ReportsAnalyticsPage />
    case 'settings':
      return <SettingsRolesPage />
    case 'final-offer':
      return <FinalOfferPage />
  }
}

/* ------------------------------------------------------------------ */
/* Toasts                                                              */
/* ------------------------------------------------------------------ */
function ToastCard({ toast }: { toast: Toast }) {
  const { dismissToast } = useApp()

  useEffect(() => {
    const id = window.setTimeout(() => dismissToast(toast.id), 3200)
    return () => window.clearTimeout(id)
  }, [toast.id, dismissToast])

  const icon =
    toast.tone === 'success' ? (
      <CheckCircle2 size={17} className="shrink-0 text-success" />
    ) : toast.tone === 'warning' ? (
      <AlertTriangle size={17} className="shrink-0 text-gold" />
    ) : (
      <Info size={17} className="shrink-0 text-info" />
    )

  return (
    <div className="anim-slide-right pointer-events-auto flex max-w-sm items-start gap-2.5 rounded-card border border-line bg-white p-4 shadow-lift">
      {icon}
      <p className="text-sm font-light leading-snug text-ink">{toast.message}</p>
      <button
        onClick={() => dismissToast(toast.id)}
        className="press ml-1 shrink-0 rounded p-0.5 text-muted transition-colors hover:text-ink"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  )
}

function ToastHost() {
  const { state } = useApp()
  if (state.toasts.length === 0) return null
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2.5">
      {state.toasts.map((t) => (
        <ToastCard key={t.id} toast={t} />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Router                                                              */
/* ------------------------------------------------------------------ */
function Router() {
  const { state } = useApp()

  if (state.route === 'login') {
    return (
      <>
        <LoginPage />
        <ToastHost />
      </>
    )
  }

  return (
    <>
      <AppShell title={TITLES[state.route]}>
        <Page route={state.route} />
      </AppShell>
      <ToastHost />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}
