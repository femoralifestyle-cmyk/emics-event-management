import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Logo from './Logo'

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const bar = useRef(null)
  const count = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone()
      return
    }

    const ctx = gsap.context(() => {
      const state = { p: 0 }
      gsap
        .timeline()
        .from('.pre-logo', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out' })
        .to(
          state,
          {
            p: 1,
            duration: 1.5,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (bar.current) bar.current.style.transform = `scaleX(${state.p})`
              if (count.current) count.current.textContent = String(Math.round(state.p * 100)).padStart(3, '0')
            },
          },
          0.15,
        )
        .to({}, { duration: 0.2 })
        .to('.pre-logo, .pre-meta', { y: -14, opacity: 0, duration: 0.55, ease: 'power2.in' }, '+=0')
        .to(
          root.current,
          { yPercent: -100, duration: 1.05, ease: 'power4.inOut', onComplete: onDone },
          '-=0.25',
        )
    }, root)

    return () => ctx.revert()
  }, [onDone])

  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div className="absolute inset-0 overflow-hidden">
        <span className="absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8" />
        <span className="absolute left-1/2 top-1/2 h-[46vmax] w-[46vmax] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8" />
      </div>
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="pre-logo">
          <Logo light size="loader" />
        </div>
        <p className="pre-meta mt-10 text-[0.6rem] uppercase tracking-[0.42em] text-cream/55">
          Celebrate Your Special Moments
        </p>
        <div className="pre-meta mt-9 loader__bar">
          <i ref={bar} style={{ transform: 'scaleX(0)' }} />
        </div>
        <span
          ref={count}
          className="pre-meta mt-5 font-display text-xs tracking-[0.3em] text-cream/60"
        >
          000
        </span>
      </div>
    </div>
  )
}
