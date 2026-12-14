import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BoardingPassCard } from './components/BoardingPassCard'
import { EnvelopeGate } from './components/EnvelopeGate'
import { HeroSection } from './components/HeroSection'
import { PlaneTransition } from './components/PlaneTransition'

function App() {
  const [opened, setOpened] = useState(false)
  const [flying, setFlying] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (opened) window.scrollTo({ top: 0 })
  }, [opened])

  function handleOpen() {
    setOpened(true)
    if (!reduceMotion) setFlying(true)
  }

  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-mist">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="gate"
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -24 }}
            transition={{ duration: 0.35, ease: 'easeIn' }}
          >
            <EnvelopeGate onOpen={handleOpen} />
          </motion.div>
        ) : (
          <motion.div
            key="pass"
            initial={reduceMotion ? false : { opacity: 0, y: 52 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative z-10"
          >
            <HeroSection />
            <div className="px-4 pb-10 pt-2 sm:px-6 sm:pt-4">
              <BoardingPassCard />
              <p className="mx-auto mt-6 max-w-[440px] text-center font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600">
                Sealed with love · Legazpi City
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <PlaneTransition active={flying} onComplete={() => setFlying(false)} />
    </main>
  )
}

export default App
