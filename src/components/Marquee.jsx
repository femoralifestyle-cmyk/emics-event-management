import { ArrowRight } from './Icons'
import { MARQUEE } from '../data'

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="border-y border-forest/10 bg-cream py-6">
      <div className="marquee">
        <div className="marquee__track">
          {[0, 1].map((set) => (
            <div key={set} className="flex items-center" aria-hidden={set === 1}>
              {items.map((item, i) => (
                <span key={`${set}-${i}`} className="flex items-center">
                  <span className="whitespace-nowrap px-8 font-display text-lg tracking-[0.06em] text-forest/75 md:text-xl">
                    {item}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-emerald-brand/50" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
