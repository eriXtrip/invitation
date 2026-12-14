import { Clock, Compass, ExternalLink, MapPin, Navigation } from 'lucide-react'
import type { FlightLeg } from '../data/eventDetails'
import { isPlaceholder } from '../lib/format'

interface FlightLegSectionProps {
  leg: FlightLeg
}

export function FlightLegSection({ leg }: FlightLegSectionProps) {
  return (
    <section className="px-5 py-6" aria-labelledby={`leg-${leg.gate}-venue`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 whitespace-nowrap rounded-md bg-cobalt/10 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-cobalt">
            {leg.gate}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
            {leg.label}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Clock size={13} aria-hidden="true" className="text-cobalt" />
          <div className="text-right">
            <span className="block font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
              Time
            </span>
            <span className="block whitespace-nowrap font-display text-sm font-bold leading-tight text-navy">
              {leg.time}
            </span>
          </div>
        </div>
      </div>

      <h3
        id={`leg-${leg.gate}-venue`}
        className={`mt-4 font-display text-2xl font-extrabold leading-tight ${
          isPlaceholder(leg.venue) ? 'text-slate-500' : 'text-navy'
        }`}
      >
        {leg.venue}
      </h3>

      <p className="mt-1.5 flex items-start gap-1.5 text-sm leading-relaxed text-slate-600">
        <MapPin
          size={15}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-cobalt"
        />
        <span className={isPlaceholder(leg.address) ? 'text-slate-500' : ''}>
          {leg.address}
        </span>
      </p>

      {leg.landmark && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-cobalt">
            <Compass size={12} aria-hidden="true" />
            Landmark guide
          </div>
          <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
            {leg.landmark}
          </p>
        </div>
      )}

      {leg.mapUrl ? (
        <a
          href={leg.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-cobalt px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
        >
          <Navigation size={16} aria-hidden="true" />
          {leg.mapLabel ?? 'View flight map'}
          <ExternalLink size={13} aria-hidden="true" className="opacity-80" />
        </a>
      ) : (
        <div className="mt-4 flex min-h-[44px] items-center gap-2 rounded-xl border border-dashed border-perf px-4 py-3 text-xs text-slate-500">
          <MapPin size={15} aria-hidden="true" className="text-slate-500" />
          Directions will be shared soon
        </div>
      )}
    </section>
  )
}
