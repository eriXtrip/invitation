import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PlaneTakeoff } from 'lucide-react'

interface EnvelopeGateProps {
  onOpen: () => void
}

export function EnvelopeGate({ onOpen }: EnvelopeGateProps) {
  const [opening, setOpening] = useState(false)
  const timer = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  function handleOpen() {
    if (opening) return
    setOpening(true)
    timer.current = window.setTimeout(() => onOpen(), reduceMotion ? 120 : 950)
  }

  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 py-10">
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mb-9 text-center"
      >
        <div className="flex items-center justify-center gap-2 text-cobalt">
          <PlaneTakeoff size={15} aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
            A holy christening
          </span>
        </div>
        <h1 className="mt-3 font-display text-[28px] font-extrabold leading-none tracking-tight text-navy sm:text-3xl">
          YOU&apos;RE INVITED<span className="text-cobalt">!!</span>
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          A boarding pass to a sacred celebration.
        </p>
      </motion.header>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
        className="w-full max-w-[340px]"
      >
        <div className="relative aspect-[1.5/1]" style={{ perspective: '1200px' }}>
          <div className="absolute inset-0 z-0 rounded-[18px] bg-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.06),inset_0_-24px_48px_rgba(0,0,0,0.4),0_32px_60px_-30px_rgba(15,23,42,0.6)]" />

          <div className="absolute left-1/2 top-[6%] z-[2] h-[56%] w-[84%] -translate-x-1/2 overflow-hidden rounded-t-lg bg-white shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between bg-cobalt px-3 py-1.5">
              <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-white">
                Boarding pass
              </span>
              <span className="font-mono text-[7px] text-sky-100">CHR-2026</span>
            </div>
            <div className="space-y-1.5 px-3 pt-2">
              <div className="h-1.5 w-2/3 rounded bg-slate-200" />
              <div className="h-1.5 w-1/2 rounded bg-slate-200" />
              <div className="mt-2 h-1 w-full rounded bg-slate-100" />
              <div className="h-1 w-4/5 rounded bg-slate-100" />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 z-[5] bg-[#12203a]"
            style={{ clipPath: 'polygon(0 0, 0 100%, 50% 50%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[5] bg-[#101d33]"
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 50% 50%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[5] bg-[#16233c]"
            style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 50%)' }}
          />

          <motion.div
            className="absolute inset-x-0 top-0 z-10 h-[62%]"
            style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
            animate={{ rotateX: opening ? 180 : 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.8, delay: opening ? 0.14 : 0, ease: 'easeInOut' }
            }
          >
            <div
              className="h-full w-full bg-gradient-to-b from-[#1b2a47] to-[#0f172a] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.6)]"
              style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
            />
          </motion.div>

          <div className="airmail-frame z-20" aria-hidden="true" />

          <div
            className="absolute left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            style={{ top: '62%' }}
          >
            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={opening}
              aria-label="Break the wax seal and open the invitation"
              animate={opening ? { scale: 0.4, opacity: 0, rotate: -10 } : { scale: 1, opacity: 1 }}
              whileHover={opening ? undefined : { scale: 1.06 }}
              whileTap={opening ? undefined : { scale: 0.95 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: 'easeIn' }}
              className="group relative grid h-16 w-16 place-items-center rounded-full focus-visible:outline-amber"
            >
              <span
                aria-hidden="true"
                className="seal-ring absolute inset-0 rounded-full border border-amber/60"
              />
              <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_26%,#fbbf24,#d97706_58%,#b45309)] shadow-[inset_0_2px_5px_rgba(255,255,255,0.55),inset_0_-4px_8px_rgba(120,53,15,0.65),0_10px_20px_-6px_rgba(15,23,42,0.6)]" />
              <span
                aria-hidden="true"
                className="absolute inset-[7px] rounded-full border border-dashed border-navy/30"
              />
              <PlaneTakeoff
                size={24}
                strokeWidth={2}
                aria-hidden="true"
                className="relative -rotate-12 text-navy"
              />
            </motion.button>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.7 }}
        className="mt-9 text-center"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600">
          Tap the seal to open the envelope
        </p>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
          Air mail · First class · Legazpi City
        </p>
      </motion.div>
    </div>
  )
}
