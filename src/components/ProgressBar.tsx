import { useEffect, useState } from 'react'
import { clamp } from '../lib/format'

type Tone = 'teal' | 'gold' | 'danger' | 'navy' | 'success'

const FILLS: Record<Tone, string> = {
  teal: 'bg-teal',
  gold: 'bg-gold',
  danger: 'bg-danger',
  navy: 'bg-navy',
  success: 'bg-success',
}

interface ProgressBarProps {
  value: number // 0–100
  tone?: Tone
  height?: string
  className?: string
}

export default function ProgressBar({
  value,
  tone = 'teal',
  height = 'h-2',
  className = '',
}: ProgressBarProps) {
  const [width, setWidth] = useState(0)

  // Animate from 0 to the target width on mount / value change.
  useEffect(() => {
    const id = window.setTimeout(() => setWidth(clamp(value, 0, 100)), 60)
    return () => window.clearTimeout(id)
  }, [value])

  return (
    <div className={`${height} w-full overflow-hidden rounded-full bg-ink/5 ${className}`}>
      <div
        className={`${height} rounded-full ${FILLS[tone]}`}
        style={{ width: `${width}%`, transition: 'width 0.8s cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
    </div>
  )
}
