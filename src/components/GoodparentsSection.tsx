import { HeartHandshake } from 'lucide-react'

interface GoodparentsSectionProps {
  godmothers: string[]
  godfathers: string[]
}

function NameList({ title, names }: { title: string; names: string[] }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
      <p className="text-center font-mono text-[9px] uppercase tracking-[0.16em] text-cobalt">
        {title}
      </p>
      <ul className="mt-2 space-y-1.5">
        {names.map((name) => (
          <li
            key={name}
            className="border-b border-slate-200 pb-1.5 text-center text-[12px] leading-snug text-navy last:border-b-0 last:pb-0"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function GoodparentsSection({
  godmothers,
  godfathers,
}: GoodparentsSectionProps) {
  return (
    <section className="px-5 py-6" aria-labelledby="goodparents-title">
      <div className="flex items-center justify-center gap-2 text-cobalt">
        <HeartHandshake size={16} aria-hidden="true" />
        <p className="font-mono text-[10px] uppercase tracking-[0.18em]">
          Godparents
        </p>
      </div>
      <h3
        id="goodparents-title"
        className="mt-1 text-center font-display text-lg font-extrabold text-navy"
      >
        Ninang &amp; Ninong
      </h3>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <NameList title="Goodmother" names={godmothers} />
        <NameList title="Goodfather" names={godfathers} />
      </div>
    </section>
  )
}
