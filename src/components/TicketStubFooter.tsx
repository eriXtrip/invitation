import { Download } from 'lucide-react'

interface TicketStubFooterProps {
  ticketId: string
  dressCode: string
  dressCodeNote: string
  onDownload: () => void
}

const BAR_WIDTHS = [
  2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 4, 1, 2, 3, 1, 1, 2, 1, 4, 1, 3,
  1, 2, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 1, 1, 3, 1, 2, 4, 1, 1, 2, 3, 1,
]

export function TicketStubFooter({
  ticketId,
  dressCode,
  dressCodeNote,
  onDownload,
}: TicketStubFooterProps) {
  return (
    <footer className="relative bg-cobalt px-5 pb-6 pt-5 text-white">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-sky-100">
            Cabin attire
          </p>
          <p className="mt-1 font-display text-sm font-bold leading-tight">
            {dressCode}
          </p>
          <p className="text-xs leading-tight text-sky-100">{dressCodeNote}</p>
        </div>
        <div className="text-right">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-sky-100">
            Ticket ID
          </p>
          <p className="mt-1 font-mono text-xs font-semibold tracking-[0.02em]">
            {ticketId}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onDownload}
        className="mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-cobalt transition-colors hover:bg-sky-50 focus-visible:outline-white active:bg-sky-100"
      >
        <Download size={16} aria-hidden="true" />
        Save invitation
      </button>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div className="flex h-10 items-end gap-[2px]" aria-hidden="true">
          {BAR_WIDTHS.map((width, index) => (
            <span
              key={index}
              style={{ width: `${width}px` }}
              className="h-full rounded-[1px] bg-white/90"
            />
          ))}
        </div>
        <div className="text-right">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-sky-100">
            Thank you
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-sky-100">
            God bless your journey
          </p>
        </div>
      </div>
    </footer>
  )
}
