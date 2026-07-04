/** Clamp a number between min and max. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), max)
}

/** Round to two decimal places. */
export function round2(n: number): number {
  return Math.round(n * 100) / 100
}

/** Format a Saudi riyal amount, e.g. `SAR 1,000,000`. */
export function sar(n: number): string {
  return `SAR ${Math.round(n).toLocaleString('en-US')}`
}

/** Format a decimal (0–1) as a percentage string, e.g. `14.3%`. */
export function pct(decimal: number, digits = 1): string {
  return `${(decimal * 100).toFixed(digits)}%`
}

/** Format a signed decimal difference as percentage points, e.g. `+6.4 pp`. */
export function pts(decimal: number, digits = 1): string {
  const sign = decimal >= 0 ? '+' : '-'
  return `${sign}${Math.abs(decimal * 100).toFixed(digits)} pp`
}

/** Simple amortised monthly payment for a financing amount. */
export function monthlyPayment(principal: number, annualRatePct: number, months: number): number {
  const r = annualRatePct / 100 / 12
  if (months <= 0) return principal
  if (r === 0) return principal / months
  const factor = Math.pow(1 + r, months)
  return (principal * r * factor) / (factor - 1)
}

/** Extract up to two initials from a full name. */
export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}
