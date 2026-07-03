import { useEffect, useState } from 'react'
import { clamp } from '../lib/format'

interface ScoreRingProps {
  value: number // 0–100
  size?: number
  stroke?: number
  label?: string
  suffix?: string
}

export default function ScoreRing({
  value,
  size = 150,
  stroke = 11,
  label,
  suffix = '/100',
}: ScoreRingProps) {
  const [progress, setProgress] = useState(0)

  // Trigger the CSS stroke transition just after mount.
  useEffect(() => {
    const id = window.setTimeout(() => setProgress(clamp(value, 0, 100)), 90)
    return () => window.clearTimeout(id)
  }, [value])

  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference
  const color =
    value >= 70 ? 'var(--color-teal)' : value >= 55 ? 'var(--color-gold)' : 'var(--color-danger)'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#EEF2F6"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.15s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="anim-pop font-semibold text-ink" style={{ fontSize: size / 4.3, lineHeight: 1 }}>
          {Math.round(value)}
          <span className="text-muted" style={{ fontSize: size / 11 }}>
            {suffix}
          </span>
        </span>
        {label && <span className="mt-1 text-[11px] font-light text-muted">{label}</span>}
      </div>
    </div>
  )
}
