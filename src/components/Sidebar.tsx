import {
  ArrowLeftRight,
  BadgeCheck,
  BarChart3,
  Bell,
  CircleUser,
  ClipboardCheck,
  FileSearch,
  FileText,
  FolderOpen,
  Gauge,
  LayoutDashboard,
  LogOut,
  PlayCircle,
  Radar,
  Scale,
  Settings,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Route } from '../types'
import { useApp } from '../state'

interface NavItem {
  route: Route
  label: string
  icon: LucideIcon
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const GROUPS: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { route: 'home', label: 'Home', icon: LayoutDashboard },
      { route: 'dashboard', label: 'Decision Dashboard', icon: Gauge },
    ],
  },
  {
    label: 'Customer Journey',
    items: [
      { route: 'sim-intro', label: 'Simulation', icon: PlayCircle },
      { route: 'sim-results', label: 'Simulation Results', icon: ClipboardCheck },
      { route: 'customer-report', label: 'Customer Report', icon: FileText },
      { route: 'final-offer', label: 'Final Offer', icon: BadgeCheck },
    ],
  },
  {
    label: 'Deal Engine',
    items: [
      { route: 'transaction', label: 'Transactions', icon: ArrowLeftRight },
      { route: 'qist-results', label: 'Qist Engine', icon: Scale },
    ],
  },
  {
    label: 'Operations',
    items: [
      { route: 'cases', label: 'Cases', icon: FolderOpen },
      { route: 'customer-360', label: 'Customer 360', icon: CircleUser },
      { route: 'documents', label: 'Documents & KYC', icon: FileSearch },
      { route: 'rased', label: 'Rased Monitoring', icon: Radar },
      { route: 'alerts', label: 'Notifications', icon: Bell },
      { route: 'reports', label: 'Reports', icon: BarChart3 },
    ],
  },
  {
    label: 'System',
    items: [{ route: 'settings', label: 'Settings', icon: Settings }],
  },
]

interface SidebarProps {
  onNavigate?: () => void
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  const { state, navigate } = useApp()

  const go = (route: Route) => {
    navigate(route)
    onNavigate?.()
  }

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <button
        onClick={() => go('home')}
        className="press flex items-center gap-3 px-5 pb-5 pt-6 text-left"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-control bg-teal text-white shadow-card">
          <Scale size={19} />
        </span>
        <span>
          <span className="block text-[15px] font-semibold leading-tight text-navy">
            SimuLend + Qist
          </span>
          <span className="block text-[11px] font-light text-muted">Fair Financing Suite</span>
        </span>
      </button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {GROUPS.map((group) => (
          <div key={group.label} className="mt-4 first:mt-0">
            <p className="px-2 pb-1.5 text-[10px] uppercase tracking-[0.14em] text-muted">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = state.route === item.route
                const Icon = item.icon
                return (
                  <li key={item.route}>
                    <button
                      onClick={() => go(item.route)}
                      className={`group relative flex w-full items-center gap-3 rounded-control px-3 py-2 text-left text-sm transition-all duration-200 ${
                        active
                          ? 'bg-sky-soft font-semibold text-navy'
                          : 'font-normal text-muted hover:bg-page hover:text-ink'
                      }`}
                    >
                      <span
                        className={`absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-teal transition-transform duration-300 ${
                          active ? 'scale-y-100' : 'scale-y-0'
                        }`}
                      />
                      <Icon
                        size={17}
                        className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                          active ? 'text-teal' : ''
                        }`}
                      />
                      {item.label}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-line p-4">
        <div className="mb-3 rounded-control bg-mint px-3 py-2 text-[11px] font-light text-teal-dark">
          Demo environment · mock data only
        </div>
        <button
          onClick={() => go('login')}
          className="press flex w-full items-center gap-2 rounded-control px-3 py-2 text-sm text-muted transition-colors hover:bg-danger-soft hover:text-danger"
        >
          <LogOut size={16} /> Sign out
        </button>
      </div>
    </div>
  )
}
