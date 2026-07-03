import type { ReactNode } from 'react'
import Card from './Card'
import Badge, { type BadgeTone } from './Badge'

interface MetricCardProps {
  label: string
  value: ReactNode
  sub?: ReactNode
  icon?: ReactNode
  tone?: BadgeTone
  badge?: { text: string; tone: BadgeTone }
  className?: string
}

const ICON_TONES: Record<BadgeTone, string> = {
  neutral: 'bg-ink/5 text-muted',
  teal: 'bg-mint text-teal-dark',
  success: 'bg-success-soft text-success',
  warning: 'bg-gold-soft text-gold',
  danger: 'bg-danger-soft text-danger',
  info: 'bg-sky-soft text-info',
  navy: 'bg-navy/5 text-navy',
}

export default function MetricCard({
  label,
  value,
  sub,
  icon,
  tone = 'teal',
  badge,
  className = '',
}: MetricCardProps) {
  return (
    <Card hover pad="p-5" className={className}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-light text-muted">{label}</p>
          <p className="mt-1 truncate text-2xl font-semibold text-ink">{value}</p>
          {sub && <p className="mt-1 text-xs font-light text-muted">{sub}</p>}
          {badge && (
            <div className="mt-2">
              <Badge tone={badge.tone} dot>
                {badge.text}
              </Badge>
            </div>
          )}
        </div>
        {icon && (
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-control ${ICON_TONES[tone]}`}
          >
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}
