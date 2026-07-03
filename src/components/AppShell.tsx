import { useState } from 'react'
import type { ReactNode } from 'react'
import { Lock, X } from 'lucide-react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

interface AppShellProps {
  title: string
  children: ReactNode
}

export default function AppShell({ title, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-page">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-line lg:block">
        <Sidebar />
      </aside>

      {/* Mobile slide-over */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="anim-fade absolute inset-0 bg-navy/45" onClick={() => setMenuOpen(false)} />
          <div className="anim-slide-left absolute inset-y-0 left-0 w-[280px] border-r border-line shadow-lift">
            <button
              onClick={() => setMenuOpen(false)}
              className="press absolute right-3 top-4 z-10 rounded-control bg-white p-1.5 text-muted hover:text-ink"
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-h-screen flex-col lg:pl-[264px]">
        <Topbar title={title} onMenu={() => setMenuOpen(true)} />

        <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>

        <footer className="flex items-center justify-center gap-1.5 border-t border-line bg-white py-5 text-xs font-light text-muted">
          <Lock size={12} />
          All data is encrypted and secure · © 2026 SimuLend + Qist
        </footer>
      </div>
    </div>
  )
}
