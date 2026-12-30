import { ArrowUpRight, ArrowRight } from './Icons'
import { SERVICES } from '../data'
import { scrollToHash } from '../lib/scroll'

export default function Services({ onEnquire }) {
  return (
    <section id="services" className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 border-b border-forest/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow" data-reveal>
              What We Do
            </p>
            <h2
              className="display mt-5 text-[clamp(2.2rem,5vw,4.4rem)] uppercase text-forest"
              data-split
            >
              Our Services
            </h2>
          </div>
          <p className="lede max-w-sm md:text-right" data-reveal>
            One team for every part of your celebration, from the first plan to the final
            farewell.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6">
          {SERVICES.map((service, i) => (
            <article key={service.id} className={`group ${service.span}`} data-reveal>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  onEnquire(service.title)
                }}
                className="group block w-full cursor-pointer text-left"
                aria-label={`Enquire about ${service.title}`}
              >
                <div className={`media ${service.ratio} w-full`}>
                  <img
                    src={service.image}
                    alt={`${service.title} by Emics Event Management`}
                    width="1400"
                    height="1050"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/25" />
                  <span className="pointer-events-none absolute left-4 top-4 text-[0.58rem] uppercase tracking-[0.24em] text-white/85 mix-blend-difference">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pointer-events-none absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-forest opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight />
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-forest/12 pt-4">
                  <h3 className="font-display text-[1.4rem] leading-tight text-forest md:text-[1.55rem]">
                    {service.title}
                  </h3>
                  <span className="hidden shrink-0 items-center gap-1 text-[0.58rem] uppercase tracking-[0.2em] text-emerald-brand opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:flex">
                    Enquire
                  </span>
                </div>
                <p className="mt-2 max-w-[30rem] text-[0.82rem] font-light leading-[1.7] text-ink/55">
                  {service.desc}
                </p>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-5 border-t border-forest/10 pt-8 sm:flex-row sm:items-center sm:justify-between" data-reveal>
          <p className="font-display text-xl text-forest md:text-2xl">
            Not sure where to start? Tell us your date.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToHash('#contact')
            }}
            className="btn btn-primary"
          >
            <span>Start Planning</span>
            <ArrowRight />
          </a>
        </div>
      </div>
    </section>
  )
}
