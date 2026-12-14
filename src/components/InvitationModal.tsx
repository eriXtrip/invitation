import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { toPng } from 'html-to-image'
import { Check, Download, Loader2, X } from 'lucide-react'
import type { EventDetails } from '../data/eventDetails'
import { InvitationPoster } from './InvitationPoster'

interface InvitationModalProps {
  open: boolean
  onClose: () => void
  event: EventDetails
}

type Status = 'idle' | 'working' | 'done' | 'error'

function fileSlug(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'invitation'
  )
}

export function InvitationModal({ open, onClose, event }: InvitationModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const posterRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  const openRef = useRef(open)
  const [status, setStatus] = useState<Status>('idle')
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    onCloseRef.current = onClose
    openRef.current = open
  })

  function handleClose() {
    setStatus('idle')
    onCloseRef.current()
  }

  useEffect(() => {
    if (!open) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(keyEvent: KeyboardEvent) {
      if (keyEvent.key === 'Escape') {
        keyEvent.preventDefault()
        setStatus('idle')
        onCloseRef.current()
        return
      }
      if (keyEvent.key !== 'Tab') return

      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!nodes || nodes.length === 0) return
      const focusable = Array.from(nodes)
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (keyEvent.shiftKey && document.activeElement === first) {
        keyEvent.preventDefault()
        last.focus()
      } else if (!keyEvent.shiftKey && document.activeElement === last) {
        keyEvent.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      previouslyFocused?.focus?.()
    }
  }, [open])

  async function handleDownload() {
    const node = posterRef.current
    if (!node || status === 'working') return

    setStatus('working')
    try {
      await document.fonts.ready
      const images = Array.from(node.querySelectorAll('img'))
      await Promise.all(
        images.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve, reject) => {
                img.onload = () => resolve()
                img.onerror = () => reject(new Error('Image failed to load'))
              }),
        ),
      )
      await new Promise((resolve) =>
        requestAnimationFrame(() => resolve(null)),
      )

      const dataUrl = await toPng(node, {
        cacheBust: true,
        backgroundColor: '#ffffff',
        pixelRatio: Math.min(3, Math.max(2, 900 / Math.max(node.offsetWidth, 1))),
      })

      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `${fileSlug(event.celebrantName)}-invitation.png`
      document.body.appendChild(link)
      link.click()
      link.remove()

      if (openRef.current) setStatus('done')
      window.setTimeout(() => {
        setStatus((current) => (current === 'done' ? 'idle' : current))
      }, 2600)
    } catch (error) {
      console.error(error)
      if (openRef.current) setStatus('error')
    }
  }

  const motionProps = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { y: '100%', opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: '100%', opacity: 0 },
      }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            aria-hidden="true"
            onClick={handleClose}
            className="absolute inset-0 bg-navy/60"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="invitation-title"
            {...motionProps}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-white sm:rounded-3xl"
          >
            <div className="flex items-center justify-between gap-3 bg-cobalt px-5 py-3.5 text-white">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-sky-100">
                  Invitation · {event.flightNumber}
                </p>
                <h2
                  id="invitation-title"
                  className="font-display text-lg font-extrabold leading-tight"
                >
                  Save your invitation
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close invitation dialog"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-white"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-5">
              <p className="text-sm text-slate-600">
                Keep this boarding pass close. Download it as an image to save,
                print, or share it with family.
              </p>

              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.35)]">
                <InvitationPoster ref={posterRef} />
              </div>
            </div>

            <div className="border-t border-slate-200 bg-white px-5 pb-3 pt-3">
              <button
                type="button"
                onClick={handleDownload}
                disabled={status === 'working'}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-cobalt-dark disabled:cursor-wait disabled:opacity-80"
              >
                {status === 'working' ? (
                  <>
                    <Loader2
                      size={16}
                      aria-hidden="true"
                      className="animate-spin"
                    />
                    Preparing image…
                  </>
                ) : status === 'done' ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    Image saved
                  </>
                ) : (
                  <>
                    <Download size={16} aria-hidden="true" />
                    Download invitation image
                  </>
                )}
              </button>

              {status === 'error' && (
                <p
                  role="status"
                  className="mt-2 text-center text-xs text-rose-600"
                >
                  Could not create the image. Please try again.
                </p>
              )}
              <p aria-live="polite" className="sr-only">
                {status === 'working'
                  ? 'Preparing invitation image'
                  : status === 'done'
                    ? 'Invitation image downloaded'
                    : ''}
              </p>
              <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-slate-500">
                {event.ticketId} · Thank you &amp; God bless
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
