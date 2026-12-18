import { useState } from 'react'
import { Plane } from 'lucide-react'
import { event } from '../data/eventDetails'
import { CelebrantGallery } from './CelebrantGallery'
import { CountdownTimer } from './CountdownTimer'
import { FlightLegSection } from './FlightLegSection'
import { GoodparentsSection } from './GoodparentsSection'
import { InvitationModal } from './InvitationModal'
import { TicketStubFooter } from './TicketStubFooter'

export function BoardingPassCard() {
  const [inviteOpen, setInviteOpen] = useState(false)

  return (
    <>
      <article className="relative mx-auto flex w-full max-w-[440px] flex-col gap-0">
        <div className="relative overflow-hidden rounded-t-[26px] bg-white">
          <header className="relative overflow-hidden bg-cobalt text-white">
            <div className="flex items-center justify-between gap-3 px-5 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <Plane size={15} aria-hidden="true" className="shrink-0" />
                <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] sm:text-[10px]">
                  Boarding pass
                </span>
                <span
                  aria-hidden="true"
                  className="hidden h-3 w-px shrink-0 bg-white/30 min-[360px]:block"
                />
                <span className="hidden whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] min-[360px]:inline sm:text-[10px]">
                  {event.eventTitle}
                </span>
              </div>
              <div className="shrink-0 text-right">
                <span className="block font-mono text-[8px] uppercase tracking-[0.14em] text-sky-100">
                  Flight
                </span>
                <span className="block font-mono text-xs font-bold leading-none">
                  {event.flightNumber}
                </span>
              </div>
            </div>
            <div className="mx-5 border-t border-dashed border-white/30" />
          </header>

          <div className="px-5 pb-6 pt-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-slate-500">
                Route
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="min-w-0">
                  <p className="font-display text-[12px] font-bold leading-tight text-navy">
                    {event.routeOrigin}
                  </p>
                </div>
                <div className="flex flex-1 items-center gap-1 px-1 text-cobalt">
                  <span className="h-px flex-1 border-t border-dashed border-cobalt/50" />
                  <Plane
                    size={13}
                    aria-hidden="true"
                    className="shrink-0 -rotate-45"
                  />
                  <span className="h-px flex-1 border-t border-dashed border-cobalt/50" />
                </div>
                <div className="min-w-0 text-right">
                  <p className="font-display text-[12px] font-bold leading-tight text-navy">
                    {event.routeDestination}
                  </p>
                  <p className="font-mono text-[9px] tracking-[0.12em] text-slate-500">
                    {event.routeDestinationCode}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <CountdownTimer
                targetISO={event.flightDateISO}
                dateLabel={event.flightDateLabel}
              />
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="mx-5 border-t-2 border-dashed border-perf" />

        <div className="overflow-hidden bg-white">
          <FlightLegSection leg={event.ceremony} />
        </div>

        <div aria-hidden="true" className="mx-5 border-t-2 border-dashed border-perf" />

        <div className="overflow-hidden bg-white">
          <FlightLegSection leg={event.reception} />
        </div>

        <div aria-hidden="true" className="mx-5 border-t-2 border-dashed border-perf" />

        <div className="overflow-hidden bg-white">
          <GoodparentsSection
            godmothers={event.godmothers}
            godfathers={event.godfathers}
          />
        </div>

        <div aria-hidden="true" className="mx-5 border-t-2 border-dashed border-perf" />

        <div className="overflow-hidden rounded-b-[26px] bg-white">
          <CelebrantGallery items={event.gallery} />
        </div>

        <div aria-hidden="true" className="mx-5 border-t-2 border-dashed border-perf" />

        <div className="overflow-hidden rounded-[26px] bg-white">
          <TicketStubFooter
            ticketId={event.ticketId}
            dressCode={event.dressCode}
            dressCodeNote={event.dressCodeNote}
            onDownload={() => setInviteOpen(true)}
          />
        </div>
      </article>

      <InvitationModal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        event={event}
      />
    </>
  )
}
