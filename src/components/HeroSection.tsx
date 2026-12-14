import { ChevronDown, Plane } from 'lucide-react'
import { event } from '../data/eventDetails'
import { isPlaceholder } from '../lib/format'

export function HeroSection() {
  const nameIsPlaceholder = isPlaceholder(event.celebrantName)

  return (
    <section
      aria-labelledby="hero-name"
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[440px] flex-col overflow-hidden px-4 pb-6 pt-6 sm:px-6 sm:pt-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-b from-white via-mist to-mist"
      >
        <img
          src="/paperAirplainELEMENT.jpg"
          alt=""
          className="absolute -right-7 top-20 w-30 rotate-6 opacity-90 mix-blend-multiply sm:w-36"
        />
        <img
          src="/AirplainELEMENT.jpg"
          alt=""
          className="absolute -left-12 top-44 w-30 -rotate-12 opacity-80 mix-blend-multiply sm:w-36"
        />
        <img
          src="/terminalELEMENT.jpg"
          alt=""
          className="absolute -left-8 bottom-4 w-34 opacity-35 mix-blend-multiply [@media(max-height:700px)]:hidden sm:-left-10 sm:bottom-6 sm:w-36"
        />
        <img
          src="/passportELEMENT.jpg"
          alt=""
          className="absolute -right-5 bottom-6 w-28 rotate-6 opacity-75 mix-blend-multiply [@media(max-height:700px)]:hidden sm:-right-6 sm:w-28"
        />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-600">
        <span className="flex items-center gap-1.5">
          <Plane size={14} aria-hidden="true" className="text-cobalt" />
          {event.eventTitle}
        </span>
        <span>Flight {event.flightNumber}</span>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-8 text-center">
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute -inset-2 rounded-[30px] border border-dashed border-cobalt/30"
          />
          {event.heroImage ? (
            <img
              src={event.heroImage}
              alt={`Portrait of ${event.celebrantName}`}
              fetchPriority="high"
              className="h-[290px] w-[252px] rounded-[24px] border-4 border-white object-cover shadow-[0_18px_40px_-16px_rgba(15,23,42,0.45)] sm:h-[220px] sm:w-[176px]"
            />
          ) : (
            <div className="flex h-[190px] w-[152px] items-center justify-center rounded-[24px] border border-slate-200 bg-sky-50 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
              Photo
            </div>
          )}
          <span className="absolute -bottom-3 -left-3 -rotate-6 rounded-md border border-dashed border-gold/60 bg-white px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-gold">
            First class
          </span>
        </div>

        <p className="mt-7 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
          <span className="rounded-md border border-slate-200 bg-white p-0.5 shadow-sm">
            <img
              src="/pailothatELEMENT.jpg"
              alt=""
              aria-hidden="true"
              className="block h-5 w-5 -rotate-6"
            />
          </span>
          Passenger / Celebrant
        </p>
        <h1
          id="hero-name"
          className={`mt-2 font-display text-[30px] font-extrabold leading-[1.05] tracking-tight sm:text-4xl ${nameIsPlaceholder ? 'text-slate-500' : 'text-navy'
            }`}
        >
          {event.celebrantName}
        </h1>
        <p className="mt-2 max-w-[300px] text-sm leading-relaxed text-slate-600">
          {event.celebrantSubtitle}
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-3.5 py-1.5 shadow-sm backdrop-blur">
          <img
            src="/pinELEMENT.jpg"
            alt=""
            aria-hidden="true"
            className="h-5 w-5 mix-blend-multiply"
          />
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-600">
            Boarding
          </span>
          <span className="font-display text-xs font-bold uppercase tracking-wide text-navy">
            {event.flightDateLabel}
          </span>
        </div>
      </div>

      <div className="relative z-10 mt-auto flex flex-col items-center gap-1 text-slate-600">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em]">
          Scroll for your itinerary
        </span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="motion-safe:animate-bounce"
        />
      </div>
    </section>
  )
}
