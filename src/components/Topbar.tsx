import { Bell, Menu, Search } from 'lucide-react'
import { useApp } from '../state'
import { initials } from '../lib/format'

const PROFILE_NAME = 'Omar Farooq'
const PROFILE_ROLE = 'Relationship Manager'

interface TopbarProps {
  title: string
  onMenu: () => void
}

export default function Topbar({ title, onMenu }: TopbarProps) {
  const { navigate, toast } = useApp()

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        {/* Mobile menu */}
        <button
          onClick={onMenu}
          className="press rounded-control p-2 text-muted transition-colors hover:bg-page hover:text-ink lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <h1 className="min-w-0 truncate text-[15px] font-semibold text-ink sm:text-base">{title}</h1>

        {/* Search */}
        <form
          className="relative ml-auto hidden w-72 md:block"
          onSubmit={(e) => {
            e.preventDefault()
            navigate('cases')
            toast('Search opens the Cases workspace in demo mode.', 'info')
          }}
        >
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="search"
            placeholder="Search customers, cases, alerts…"
            className="w-full rounded-control border border-line bg-page py-2 pl-9 pr-12 text-sm font-light outline-none transition-all duration-200 placeholder:text-muted/80 focus:border-teal/50 focus:bg-white focus:ring-2 focus:ring-teal/15"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-line bg-white px-1.5 py-0.5 text-[10px] text-muted">
            ⏎
          </kbd>
        </form>

        {/* Notification bell */}
        <button
          onClick={() => navigate('alerts')}
          className="press relative ml-auto rounded-control p-2 text-muted transition-colors hover:bg-page hover:text-ink md:ml-0"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="dot-pulse absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
        </button>

        <span className="hidden h-8 w-px bg-line sm:block" />

        {/* Profile */}
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white">
            {initials(PROFILE_NAME)}
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-semibold leading-tight text-ink">{PROFILE_NAME}</span>
            <span className="block text-[11px] font-light text-muted">{PROFILE_ROLE}</span>
          </span>
        </div>
      </div>
    </header>
  )
}
