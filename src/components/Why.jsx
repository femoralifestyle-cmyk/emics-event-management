import { WHY } from '../data'

export default function Why() {
  return (
    <section className="relative overflow-hidden bg-white py-24 md:py-32">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow" data-reveal>
              Why Emics
            </p>
            <h2
              className="display mt-5 text-[clamp(2.2rem,4.6vw,4rem)] uppercase text-forest"
              data-split
            >
              Your vision.
              <br />
              Our creation.
            </h2>
            <p className="lede mt-7 max-w-sm" data-reveal>
              We plan with you, not around you. The result is a celebration that feels calm,
              personal and completely yours.
            </p>

            <div className="media mt-10 aspect-[5/4] w-full" data-parallax-wrap>
              <img
                src="/images/detail.jpg"
                alt="Green and gold wedding table styling detail"
                width="1024"
                height="820"
                loading="lazy"
                decoding="async"
                data-parallax="7"
                className="absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-16">
            <div className="border-t border-forest/12">
              {WHY.map((item, i) => (
                <div
                  key={item.title}
                  className="group relative grid gap-3 border-b border-forest/12 py-7 sm:grid-cols-[auto_1fr] sm:gap-8 md:py-8"
                  data-reveal
                >
                  <span className="font-display text-sm tracking-[0.2em] text-emerald-brand/70">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-forest transition-transform duration-500 group-hover:translate-x-1 md:text-[1.75rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-[0.85rem] font-light leading-[1.75] text-ink/55">
                      {item.desc}
                    </p>
                  </div>
                  <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-emerald-brand transition-transform duration-700 group-hover:scale-x-100" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
