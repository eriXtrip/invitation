import { useEffect, useState } from 'react'
import { CalendarDays, Plane } from 'lucide-react'
import { getCountdown, pad2 } from '../lib/format'

interface CountdownTimerProps {
  targetISO: string
  dateLabel: string
}

export function CountdownTimer({ targetISO, dateLabel }: CountdownTimerProps) {
  const [now, setNow] = useState<number>(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const countdown = getCountdown(targetISO, now)
  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Mins', value: countdown.minutes },
    { label: 'Secs', value: countdown.seconds },
  ]

  return (
    <div className="relative overflow-hidden rounded-2xl bg-navy px-4 py-4">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-amber">
          <Plane size={12} aria-hidden="true" />
          Boarding in
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.08em] text-slate-400">
          <CalendarDays size={12} aria-hidden="true" />
          {dateLabel}
        </span>
      </div>

      <div
        role="group"
        className="mt-3 grid grid-cols-4 gap-2"
        aria-label={`Time remaining until ${dateLabel}`}
      >
        {units.map((unit) => (
          <div key={unit.label} className="text-center">
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.05] py-2">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-1.5 top-1/2 h-px -translate-y-1/2 bg-white/10"
              />
              <span className="block font-mono text-2xl font-bold leading-none tabular-nums text-white">
                {pad2(unit.value)}
              </span>
            </div>
            <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      {!countdown.ready && (
        <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-amber">
          The flight has arrived
        </p>
      )}
    </div>
  )
}
