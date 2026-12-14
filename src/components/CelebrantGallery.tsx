import { Camera } from 'lucide-react'
import type { GalleryItem } from '../data/eventDetails'
import { PhotoFrame } from './PhotoFrame'

interface CelebrantGalleryProps {
  items: GalleryItem[]
}

export function CelebrantGallery({ items }: CelebrantGalleryProps) {
  return (
    <section className="py-6" aria-labelledby="gallery-title">
      <div className="flex items-end justify-between px-5">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cobalt">
            Window seat
          </div>
          <h3
            id="gallery-title"
            className="mt-0.5 font-display text-lg font-extrabold text-navy"
          >
            In-flight gallery
          </h3>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
          Swipe
        </span>
      </div>

      <div
        role="region"
        aria-label="Celebrant photo gallery, scroll horizontally"
        tabIndex={0}
        className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1"
      >
        {items.map((item) => (
          <figure
            key={item.tag}
            className="relative w-[60%] max-w-[220px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-white"
          >
            <div className="aspect-[4/5]">
              <PhotoFrame
                src={item.src}
                alt={item.alt}
                window
                className="h-full w-full"
              />
            </div>
            <figcaption className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-navy/90 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white">
              <Camera size={10} aria-hidden="true" />
              {item.tag}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
