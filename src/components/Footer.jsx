import Logo from './Logo'
import { ArrowUpRight, Instagram, Mail, Phone, Pin, WhatsApp } from './Icons'
import { BRAND, NAV, SERVICES, waLink } from '../data'
import { scrollToHash } from '../lib/scroll'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="shell relative">
        <div className="grid gap-12 border-b border-white/10 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-4">
            <Logo light size="footer" />
            <p className="mt-6 max-w-xs text-[0.85rem] font-light leading-[1.9] text-cream/55">
              A Kerala-based event management team creating weddings and celebrations with
              creativity, care and complete production support.
            </p>
            <p className="mt-6 font-display text-lg italic text-cream/80">
              {BRAND.tagline}
            </p>
            <div className="mt-7 flex items-center gap-3">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Emics on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-cream/80 transition-colors hover:bg-cream hover:text-forest"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Emics on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-cream/80 transition-colors hover:bg-cream hover:text-forest"
              >
                <WhatsApp className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer">
            <h2 className="text-[0.6rem] uppercase tracking-[0.28em] text-cream/40">Explore</h2>
            <ul className="mt-5 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToHash(item.href)
                    }}
                    className="text-[0.82rem] text-cream/70 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[0.6rem] uppercase tracking-[0.28em] text-cream/40">Services</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
              {SERVICES.map((service) => (
                <li key={service.id} className="text-[0.82rem] text-cream/70">
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[0.6rem] uppercase tracking-[0.28em] text-cream/40">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.85rem] text-cream/70">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cream/40" />
                <span>
                  <a href={BRAND.phonePrimaryHref} className="block hover:text-cream">
                    {BRAND.phonePrimary}
                  </a>
                  <a href={BRAND.phoneSecondaryHref} className="block hover:text-cream">
                    {BRAND.phoneSecondary}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cream/40" />
                <a href={BRAND.emailHref} className="break-all hover:text-cream">
                  {BRAND.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Pin className="mt-0.5 h-4 w-4 shrink-0 text-cream/40" />
                <span>{BRAND.address}</span>
              </li>
            </ul>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#contact')
              }}
              className="link-line mt-6 inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.2em] text-cream"
            >
              Plan your event <ArrowUpRight width="14" height="14" />
            </a>
          </div>
        </div>

        <div className="relative select-none py-10" aria-hidden="true">
          <p className="display text-center text-[clamp(3.5rem,16vw,15rem)] uppercase leading-none tracking-[0.02em] text-cream/[0.06]">
            Emics
          </p>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[0.68rem] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Emics Event Management. All rights reserved.</p>
          <p className="text-cream/50">
            Emics Event Management — Making Every Celebration Special.
          </p>
        </div>
      </div>
    </footer>
  )
}
