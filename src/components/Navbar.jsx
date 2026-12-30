import { useCallback, useEffect, useState } from 'react'
import Logo from './Logo'
import { ArrowRight, Close, Instagram, WhatsApp } from './Icons'
import { BRAND, NAV, waLink } from '../data'
import { lockScroll, scrollToHash } from '../lib/scroll'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive('#' + entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    lockScroll(open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = useCallback((hash) => {
    setOpen(false)
    window.setTimeout(() => {
      lockScroll(false)
      scrollToHash(hash, -68)
    }, 260)
  }, [])

  const solid = scrolled || open

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled && !open
            ? 'bg-white/80 shadow-[0_1px_0_rgba(6,75,45,0.08)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="shell flex h-[74px] items-center justify-between md:h-[88px]">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              go('#home')
            }}
            aria-label="Emics Event Management — home"
            className="relative z-10"
          >
            <Logo light={!scrolled || open} />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.map((item) => {
                const isActive = active === item.href
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault()
                        go(item.href)
                      }}
                      className={`link-line text-[0.7rem] font-normal uppercase tracking-[0.2em] transition-colors duration-300 ${
                        solid
                          ? isActive
                            ? 'text-forest'
                            : 'text-ink/65 hover:text-forest'
                          : isActive
                            ? 'text-white'
                            : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go('#contact')
              }}
              className="btn btn-primary hidden md:inline-flex"
            >
              <span>Plan Your Event</span>
              <ArrowRight />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`relative z-10 flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full border transition-colors lg:hidden ${
                open
                  ? 'border-cream/40 text-cream'
                  : solid
                    ? 'border-forest/20 text-forest'
                    : 'border-white/30 text-white'
              }`}
            >
              <span
                className={`h-px w-4 bg-current transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
              />
              <span
                className={`h-px w-4 bg-current transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-forest text-cream transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="grain relative flex h-full flex-col justify-between overflow-hidden px-6 pb-8 pt-28">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {NAV.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-white/10">
                  <a
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.href)
                    }}
                    className="flex items-center justify-between py-4 transition-all duration-500"
                    style={{
                      transform: open ? 'translateY(0)' : 'translateY(110%)',
                      opacity: open ? 1 : 0,
                      transitionDelay: `${open ? 120 + i * 55 : 0}ms`,
                    }}
                  >
                    <span className="font-display text-[2rem] leading-none">{item.label}</span>
                    <span className="text-[0.6rem] tracking-[0.2em] text-cream/40">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className="transition-all duration-500"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? 'translateY(0)' : 'translateY(16px)',
              transitionDelay: open ? '480ms' : '0ms',
            }}
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost w-full"
              tabIndex={open ? 0 : -1}
            >
              <WhatsApp className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
            <div className="mt-6 flex items-center justify-between text-[0.7rem] tracking-[0.08em] text-cream/60">
              <a href={BRAND.phonePrimaryHref} tabIndex={open ? 0 : -1} className="hover:text-cream">
                {BRAND.phonePrimary}
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="link-line inline-flex items-center gap-2"
              >
                <Instagram className="h-4 w-4" />
                {BRAND.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
