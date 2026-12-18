import type { Ref } from 'react'
import { CalendarDays, Plane } from 'lucide-react'
import { event } from '../data/eventDetails'
import type { FlightLeg } from '../data/eventDetails'
import { isPlaceholder } from '../lib/format'

function PosterLeg({ leg }: { leg: FlightLeg }) {
  const venueKnown = !isPlaceholder(leg.venue)
  const addressKnown = !isPlaceholder(leg.address)

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="rounded bg-cobalt/10 px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-cobalt">
            {leg.gate}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500">
            {leg.label}
          </span>
        </div>
        <span className="whitespace-nowrap font-display text-xs font-bold text-navy">
          {leg.time}
        </span>
      </div>
      <p
        className={`mt-1.5 font-display text-[15px] font-bold leading-tight ${venueKnown ? 'text-navy' : 'text-slate-500'
          }`}
      >
        {venueKnown ? leg.venue : 'Details to follow'}
      </p>
      {addressKnown && (
        <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
          {leg.address}
        </p>
      )}
    </div>
  )
}

interface InvitationPosterProps {
  ref?: Ref<HTMLDivElement>
}

export function InvitationPoster({ ref }: InvitationPosterProps) {
  return (
    <div ref={ref} className="w-full overflow-hidden bg-white text-navy">
      <div className="bg-cobalt px-5 pb-4 pt-5 text-white">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]">
            <Plane size={14} aria-hidden="true" />
            Boarding pass
          </span>
          <span className="text-right">
            <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-sky-100">
              Flight
            </span>
            <span className="block font-mono text-[11px] font-bold leading-none">
              {event.flightNumber}
            </span>
          </span>
        </div>
        <div className="my-3 border-t border-dashed border-white/30" />
        <p className="font-display text-2xl font-extrabold leading-tight">
          {event.eventTitle}
        </p>
        <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-sky-100">
          In celebration of {event.celebrantName}
        </p>
      </div>

      {event.heroImage && (
        <img
          src={event.heroImage}
          alt=""
          className="h-full w-full object-cover object-[center_32%]"
        />
      )}

      <div className="px-5 pt-5 text-center">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
          Passenger / Celebrant
        </p>
        <p
          className={`mt-1 font-display text-[26px] font-extrabold leading-tight ${isPlaceholder(event.celebrantName) ? 'text-slate-500' : 'text-navy'
            }`}
        >
          {event.celebrantName}
        </p>
        <p className="mt-1 text-[13px] leading-snug text-slate-600">
          {event.celebrantSubtitle}
        </p>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
          <CalendarDays size={13} aria-hidden="true" className="text-cobalt" />
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-slate-600">
            Boarding
          </span>
          <span className="font-display text-[11px] font-bold uppercase tracking-wide text-navy">
            {event.flightDateLabel}
          </span>
        </div>
      </div>

      <div className="mx-5 mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
          Route
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className="font-display text-[11px] font-bold leading-tight text-navy">
            {event.routeOrigin}
          </span>
          <span className="flex flex-1 items-center gap-1 text-cobalt">
            <span className="h-px flex-1 border-t border-dashed border-cobalt/50" />
            <Plane size={11} aria-hidden="true" className="shrink-0 -rotate-45" />
            <span className="h-px flex-1 border-t border-dashed border-cobalt/50" />
          </span>
          <span className="text-right font-display text-[11px] font-bold leading-tight text-navy">
            {event.routeDestination}{' '}
            <span className="font-mono text-[9px] tracking-[0.1em] text-slate-500">
              {event.routeDestinationCode}
            </span>
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-4 px-5 pb-5">
        <PosterLeg leg={event.ceremony} />
        <PosterLeg leg={event.reception} />
      </div>

      <div className="mx-5 mb-5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
        <p className="text-center font-mono text-[8px] uppercase tracking-[0.16em] text-cobalt">
          Ninang &amp; Ninong
        </p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div>
            <p className="text-center font-mono text-[7px] uppercase tracking-[0.12em] text-slate-500">
              Goodmother
            </p>
            <div className="mt-1 space-y-0.5">
              {event.godmothers.map((name) => (
                <p
                  key={name}
                  className="text-center text-[9px] leading-[1.25] text-navy"
                >
                  {name}
                </p>
              ))}
            </div>
          </div>
          <div>
            <p className="text-center font-mono text-[7px] uppercase tracking-[0.12em] text-slate-500">
              Goodfather
            </p>
            <div className="mt-1 space-y-0.5">
              {event.godfathers.map((name) => (
                <p
                  key={name}
                  className="text-center text-[9px] leading-[1.25] text-navy"
                >
                  {name}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-cobalt px-5 py-4 text-white">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sky-100">
              Cabin attire
            </p>
            <p className="mt-0.5 font-display text-xs font-bold">
              {event.dressCode}
            </p>
            <p className="text-[10px] leading-tight text-sky-100">
              {event.dressCodeNote}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-sky-100">
              Ticket ID
            </p>
            <p className="mt-0.5 font-mono text-[10px] font-semibold tracking-[0.02em]">
              {event.ticketId}
            </p>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-[0.14em] text-sky-100">
          Sealed with love · Legazpi City
        </p>
      </div>
    </div>
  )
}
