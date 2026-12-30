import { ArrowRight } from './Icons'
import { scrollToHash } from '../lib/scroll'

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24 md:py-32 lg:py-40">
      <div className="shell">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-5 lg:pt-6">
            <div
              className="media aspect-[4/5] w-full overflow-hidden"
              data-parallax-wrap
            >
              <img
                src="/images/mandap.jpg"
                alt="Floral wedding mandap styled by Emics Event Management"
                width="1400"
                height="1750"
                loading="lazy"
                decoding="async"
                data-parallax="8"
                className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
              />
            </div>

            <div className="absolute -right-2 bottom-8 hidden bg-forest px-6 py-7 text-cream md:block lg:-right-8">
              <p className="font-display text-2xl leading-tight">Kerala, India</p>
              <p className="mt-2 text-[0.58rem] uppercase tracking-[0.28em] text-cream/60">
                Weddings
                <br />
                &amp; Celebrations
              </p>
            </div>

            <p className="vertical-label absolute -left-4 top-0 hidden text-[0.58rem] uppercase tracking-[0.4em] text-forest/35 xl:block">
              The Art of Celebration
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <p className="eyebrow" data-reveal>
              About Emics
            </p>

            <h2
              className="display mt-6 text-[clamp(2rem,4.4vw,3.9rem)] uppercase text-forest"
              data-split
            >
              We create moments that last forever.
            </h2>

            <span
              className="mt-8 block h-px w-full origin-left bg-forest/15"
              data-line
              aria-hidden="true"
            />

            <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-10" data-stagger>
              <p className="lede">
                At Emics Event Management, we believe every celebration deserves to be
                extraordinary. From intimate gatherings to grand celebrations, we combine
                creativity, attention to detail, and professional execution to transform your
                ideas into unforgettable experiences.
              </p>
              <p className="lede">
                Our passion is creating beautiful moments and memories that last a lifetime.
                Every event is planned around your story, your people and the feeling you want to
                leave behind.
              </p>
            </div>

            <div className="mt-12 grid gap-px bg-forest/10 sm:grid-cols-3" data-stagger>
              {[
                { t: 'Weddings', d: 'Planning, decor and on-day care' },
                { t: 'Celebrations', d: 'Birthdays, bridal and family events' },
                { t: 'Production', d: 'Stage, sound, lighting and coverage' },
              ].map((item) => (
                <div key={item.t} className="bg-white p-6">
                  <h3 className="font-display text-xl text-forest">{item.t}</h3>
                  <p className="mt-2 text-[0.78rem] font-light leading-relaxed text-ink/55">
                    {item.d}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#services')
              }}
              className="btn btn-outline mt-10"
              data-reveal
            >
              <span>Discover Our Services</span>
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
