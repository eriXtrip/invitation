import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

interface PlaneTransitionProps {
  active: boolean
  onComplete: () => void
}

export function PlaneTransition({ active, onComplete }: PlaneTransitionProps) {
  const reduceMotion = useReducedMotion()

  return (
    <AnimatePresence>
      {active && !reduceMotion && (
        <motion.div
          key="plane-transition"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden bg-gradient-to-tr from-white via-mist to-sky-100"
          initial={{ opacity: 1 }}
          animate={{ opacity: [1, 1, 0] }}
          transition={{ duration: 0.95, times: [0, 0.7, 1] }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          <motion.img
            src="/transitionPlain.jpg"
            alt=""
            initial={{ x: '-38vw', y: '78vh', rotate: -12 }}
            animate={{ x: '99vw', y: '-28vh', rotate: -12 }}
            transition={{ duration: 0.99, ease: [0.4, 0, 0.6, 1] }}
            onAnimationComplete={onComplete}
            className="absolute left-0 top-0 w-[90vw] max-w-[820px] mix-blend-multiply will-change-transform"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
