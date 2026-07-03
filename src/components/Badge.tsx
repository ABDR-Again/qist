import type { ReactNode } from 'react'
import type { AlertSeverity, Decision, RasedStatus, ReviewState, RiskLevel } from '../types'

export type BadgeTone = 'neutral' | 'teal' | 'success' | 'warning' | 'danger' | 'info' | 'navy'

const TONES: Record<BadgeTone, string> = {
  neutral: 'bg-ink/5 text-muted',
  teal: 'bg-mint text-teal-dark',
  success: 'bg-success-soft text-success',
  warning: 'bg-gold-soft text-gold',
  danger: 'bg-danger-soft text-danger',
  info: 'bg-sky-soft text-info',
  navy: 'bg-navy/5 text-navy',
}

const DOTS: Record<BadgeTone, string> = {
  neutral: 'bg-muted',
  teal: 'bg-teal',
  success: 'bg-success',
  warning: 'bg-gold',
  danger: 'bg-danger',
  info: 'bg-info',
  navy: 'bg-navy',
}

interface BadgeProps {
  tone?: BadgeTone
  dot?: boolean
  className?: string
  children: ReactNode
}

export default function Badge({ tone = 'neutral', dot = false, className = '', children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${TONES[tone]} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${DOTS[tone]}`} />}
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Tone helpers shared across pages                                    */
/* ------------------------------------------------------------------ */
export function riskTone(risk: RiskLevel): BadgeTone {
  switch (risk) {
    case 'Low':
      return 'success'
    case 'Moderate-Low':
      return 'teal'
    case 'Moderate':
      return 'info'
    case 'Moderate-High':
      return 'warning'
    case 'High':
      return 'danger'
  }
}

export function rasedTone(status: RasedStatus): BadgeTone {
  return status === 'Clear' ? 'success' : status === 'Watch' ? 'warning' : 'danger'
}

export function reviewTone(state: ReviewState): BadgeTone {
  switch (state) {
    case 'Approved':
      return 'success'
    case 'In Progress':
      return 'info'
    case 'Manual Review':
      return 'warning'
    case 'Declined':
      return 'danger'
    case 'Closed':
      return 'neutral'
  }
}

export function decisionTone(decision: Decision): BadgeTone {
  switch (decision) {
    case 'Approve':
      return 'success'
    case 'Approve with Adjusted Terms':
      return 'info'
    case 'Manual Review Required':
      return 'warning'
    case 'Not Recommended':
      return 'danger'
  }
}

export function severityTone(severity: AlertSeverity): BadgeTone {
  switch (severity) {
    case 'High':
      return 'danger'
    case 'Medium':
      return 'warning'
    case 'Low':
      return 'info'
    case 'Info':
      return 'neutral'
  }
}
