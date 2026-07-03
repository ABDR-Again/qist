import type { ReactNode } from 'react'

interface CardProps {
  title?: ReactNode
  subtitle?: ReactNode
  action?: ReactNode
  hover?: boolean
  pad?: string
  className?: string
  children: ReactNode
}

export default function Card({
  title,
  subtitle,
  action,
  hover = false,
  pad = 'p-6',
  className = '',
  children,
}: CardProps) {
  return (
    <section
      className={`rounded-card border border-line bg-white shadow-card ${hover ? 'card-hover' : ''} ${pad} ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="text-[15px] font-semibold text-ink">{title}</h3>}
            {subtitle && <p className="mt-0.5 text-sm font-light text-muted">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
