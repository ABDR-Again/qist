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
    label: 'نظرة عامة',
    items: [
      { route: 'home', label: 'الرئيسية', icon: LayoutDashboard },
      { route: 'dashboard', label: 'لوحة القرار', icon: Gauge },
    ],
  },
  {
    label: 'رحلة العميل',
    items: [
      { route: 'sim-intro', label: 'المحاكاة', icon: PlayCircle },
      { route: 'sim-results', label: 'نتائج المحاكاة', icon: ClipboardCheck },
      { route: 'customer-report', label: 'تقرير العميل', icon: FileText },
      { route: 'final-offer', label: 'العرض النهائي', icon: BadgeCheck },
    ],
  },
  {
    label: 'محرك الصفقة',
    items: [
      { route: 'transaction', label: 'المعاملات', icon: ArrowLeftRight },
      { route: 'qist-results', label: 'محرك قسط', icon: Scale },
    ],
  },
  {
    label: 'العمليات',
    items: [
      { route: 'cases', label: 'الحالات', icon: FolderOpen },
      { route: 'customer-360', label: 'ملف العميل 360', icon: CircleUser },
      { route: 'documents', label: 'المستندات والتحقق', icon: FileSearch },
      { route: 'rased', label: 'مراقبة راصد', icon: Radar },
      { route: 'alerts', label: 'الإشعارات', icon: Bell },
      { route: 'reports', label: 'التقارير', icon: BarChart3 },
    ],
  },
  {
    label: 'النظام',
    items: [{ route: 'settings', label: 'الإعدادات', icon: Settings }],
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
      <button
        onClick={() => go('home')}
        className="press flex items-center gap-3 px-5 pb-5 pt-6 text-right"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-control bg-teal text-white shadow-card">
          <Scale size={19} />
        </span>
        <span>
          <span className="block text-[15px] font-semibold leading-tight text-navy">
            SimuLend + Qist
          </span>
          <span className="block text-[11px] font-light text-muted">منصة التمويل العادل</span>
        </span>
      </button>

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
                      className={`group relative flex w-full items-center gap-3 rounded-control px-3 py-2 text-right text-sm transition-all duration-200 ${
                        active
                          ? 'bg-sky-soft font-semibold text-navy'
                          : 'font-normal text-muted hover:bg-page hover:text-ink'
                      }`}
                    >
                      <span
                        className={`absolute right-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-l-full bg-teal transition-transform duration-300 ${
                          active ? 'scale-y-100' : 'scale-y-0'
                        }`}
                      />
                      <Icon
                        size={17}
                        className={`shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5 ${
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

      <div className="border-t border-line p-4">
        <div className="mb-3 rounded-control bg-mint px-3 py-2 text-[11px] font-light text-teal-dark">
          بيئة تجريبية · بيانات وهمية فقط
        </div>
        <button
          onClick={() => go('login')}
          className="press flex w-full items-center gap-2 rounded-control px-3 py-2 text-sm text-muted transition-colors hover:bg-danger-soft hover:text-danger"
        >
          <LogOut size={16} /> تسجيل الخروج
        </button>
      </div>
    </div>
  )
}
