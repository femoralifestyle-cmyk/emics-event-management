import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowUpRight } from './Icons'
import Lightbox from './Lightbox'
import { WORK, WORK_FILTERS } from '../data'
import { lockScroll } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/motion'

export default function Work() {
  const [filter, setFilter] = useState('All')
  const [open, setOpen] = useState(-1)
  const gridRef = useRef(null)
  const first = useRef(true)

  const items = useMemo(
    () => (filter === 'All' ? WORK : WORK.filter((w) => w.category === filter)),
    [filter],
  )

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (prefersReducedMotion() || !gridRef.current) return
    gsap.fromTo(
      gridRef.current.querySelectorAll('.work-item'),
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out' },
    )
  }, [filter])

  useEffect(() => {
    lockScroll(open > -1)
    return () => lockScroll(false)
  }, [open])

  const move = (dir) =>
    setOpen((current) => (current + dir + items.length) % items.length)

  return (
    <section id="work" className="relative overflow-hidden bg-forest py-24 text-cream md:py-32">
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="shell relative">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow eyebrow--light" data-reveal>
              Portfolio
            </p>
            <h2
              className="display mt-5 text-[clamp(2.2rem,5vw,4.4rem)] uppercase text-cream"
              data-split
            >
              Every event has a story.
            </h2>
          </div>
          <p className="max-w-xs text-[0.85rem] font-light leading-[1.8] text-cream/60" data-reveal>
            A closer look at the stages, tables and celebrations we design.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-y border-white/12 py-5"
          role="group"
          aria-label="Filter portfolio by category"
          data-reveal
        >
          {WORK_FILTERS.map((cat) => {
            const isActive = filter === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat)
                  setOpen(-1)
                }}
                aria-pressed={isActive}
                className={`link-line text-[0.62rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? 'text-cream' : 'text-cream/45 hover:text-cream/80'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setOpen(i)}
              className={`work-item group relative block w-full self-start overflow-hidden text-left ${
                i % 5 === 0 ? 'lg:col-span-2' : ''
              }`}
              aria-label={`View ${item.title}`}
            >
              <span
                className={`media block w-full ${
                  i % 5 === 0 ? 'aspect-[4/3] lg:aspect-[16/9]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  width="1400"
                  height="1050"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-95" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                  <span className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                    <span className="block text-[0.55rem] uppercase tracking-[0.24em] text-cream/60">
                      {item.category}
                    </span>
                    <span className="mt-1.5 block font-display text-xl text-cream md:text-2xl">
                      {item.title}
                    </span>
                  </span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-cream opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <ArrowUpRight width="16" height="16" />
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>

        <p className="mt-10 text-[0.62rem] uppercase tracking-[0.2em] text-cream/35" data-reveal>
          Images shown are placeholders until official Emics event photographs are added.
        </p>
      </div>

      {open > -1 && (
        <Lightbox
          items={items}
          index={open}
          onClose={() => setOpen(-1)}
          onPrev={() => move(-1)}
          onNext={() => move(1)}
        />
      )}
    </section>
  )
}
