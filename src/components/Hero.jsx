import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowRight, Instagram } from './Icons'
import { BRAND } from '../data'
import { scrollToHash } from '../lib/scroll'
import { prefersReducedMotion } from '../lib/motion'
import { splitWords } from '../lib/split'

const SLIDES = [
  {
    src: '/images/hero-wedding.jpg',
    alt: 'Luxury wedding stage with white florals and warm lights',
  },
  { src: '/images/mandap.jpg', alt: 'Elegant floral wedding mandap in daylight' },
  { src: '/images/sangeet.jpg', alt: 'Grand sangeet stage with floral backdrop' },
]

export default function Hero({ ready }) {
  const root = useRef(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 7500)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!ready) return
    const heading = root.current?.querySelector('h1')
    if (heading) splitWords(heading)
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-media', { scale: 1.12, opacity: 0, duration: 2.2, ease: 'power2.out' })
        .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.9 }, 0.5)
        .from(
          '#home .word-inner',
          { yPercent: 115, duration: 1.25, stagger: 0.055, ease: 'power4.out' },
          0.6,
        )
        .from('.hero-sub', { y: 26, opacity: 0, duration: 1 }, 1.15)
        .from('.hero-cta > *', { y: 22, opacity: 0, duration: 0.9, stagger: 0.1 }, 1.3)
        .from('.hero-foot', { opacity: 0, duration: 1 }, 1.6)
    }, root)
    return () => ctx.revert()
  }, [ready])

  const go = (e, hash) => {
    e.preventDefault()
    scrollToHash(hash)
  }

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-forest text-white"
    >
      <div className="hero-media absolute inset-0">
        {SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={i === 0 ? slide.alt : ''}
            aria-hidden={i !== 0}
            data-active={index === i}
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchpriority={i === 0 ? 'high' : 'low'}
            width="1920"
            height="1080"
            className="hero-slide"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-forest/75 via-forest/40 to-forest/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,transparent_25%,rgba(3,42,26,0.55)_100%)]" />
        <div className="grain absolute inset-0" />
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-14 md:pt-40">
        <div className="hero-eyebrow flex items-center gap-4">
          <span className="h-px w-10 bg-cream/50" />
          <p className="text-[0.6rem] uppercase tracking-[0.34em] text-cream/80 md:text-[0.68rem]">
            Kerala · Weddings &amp; Celebrations
          </p>
        </div>

        <h1
          data-split
          className="display mt-7 max-w-[16ch] text-[clamp(2.75rem,7.8vw,7.5rem)] uppercase leading-[0.94] tracking-[-0.01em]"
        >
          <span className="block">We turn your</span>
          <span className="block">moments into</span>
          <span className="block italic leading-[0.98] text-[#d8e8dc]">memories.</span>
        </h1>

        <div className="mt-9 flex flex-col gap-8 md:mt-10 md:flex-row md:items-end md:justify-between">
          <p className="hero-sub max-w-[30rem] text-[0.92rem] font-light leading-[1.8] text-cream/75 md:text-base">
            From unforgettable weddings to extraordinary celebrations, we bring your vision to
            life with creativity, passion, and perfection.
          </p>

          <div className="hero-cta flex flex-wrap items-center gap-3">
            <a href="#services" onClick={(e) => go(e, '#services')} className="btn btn-primary">
              <span>Explore Our Services</span>
              <ArrowRight />
            </a>
            <a href="#contact" onClick={(e) => go(e, '#contact')} className="btn btn-ghost">
              <span>Plan Your Event</span>
            </a>
          </div>
        </div>

        <div className="hero-foot mt-12 flex items-end justify-between border-t border-white/15 pt-6 md:mt-14">
          <a
            href="#about"
            onClick={(e) => go(e, '#about')}
            className="scroll-cue group flex items-center gap-4"
            aria-label="Scroll to about section"
          >
            <span className="cue-line transition-opacity group-hover:opacity-60" />
            <p className="text-[0.58rem] uppercase tracking-[0.32em] text-cream/60">Scroll</p>
          </a>

          <div className="flex items-center gap-6">
            <p className="hidden text-[0.6rem] uppercase tracking-[0.24em] text-cream/50 sm:block">
              {BRAND.address}
            </p>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Emics on Instagram"
              className="text-cream/60 transition-colors hover:text-cream"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
