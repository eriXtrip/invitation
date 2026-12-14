export function isPlaceholder(value: string): boolean {
  return /^\[.*\]$/.test(value.trim())
}

export function pad2(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0")
}

export interface CountdownParts {
  days: number
  hours: number
  minutes: number
  seconds: number
  ready: boolean
}

export function getCountdown(targetISO: string, now: number): CountdownParts {
  const diff = new Date(targetISO).getTime() - now
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ready: false }
  }
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    ready: true,
  }
}
