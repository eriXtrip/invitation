import { Plane } from 'lucide-react'

interface PhotoFrameProps {
  src?: string
  alt: string
  className?: string
  window?: boolean
}

export function PhotoFrame({
  src,
  alt,
  className = '',
  window = false,
}: PhotoFrameProps) {
  return (
    <div className={`relative overflow-hidden bg-sky-50 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`Placeholder for ${alt}`}
          className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#dbeafe] via-[#eff6ff] to-white"
        >
          <span className="absolute -left-6 top-6 h-16 w-24 rounded-full bg-white/80 blur-[2px]" />
          <span className="absolute -right-8 top-14 h-12 w-20 rounded-full bg-white/70 blur-[2px]" />
          <span className="absolute bottom-8 left-1/3 h-10 w-28 rounded-full bg-white/60 blur-[3px]" />
          {window && (
            <span
              aria-hidden="true"
              className="absolute inset-2.5 rounded-[999px] border border-dashed border-cobalt/25"
            />
          )}
          <span className="relative flex flex-col items-center gap-1.5">
            <Plane
              size={window ? 26 : 21}
              strokeWidth={1.6}
              aria-hidden="true"
              className="text-cobalt/45"
            />
            <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-slate-600">
              Photo
            </span>
          </span>
        </div>
      )}
    </div>
  )
}
