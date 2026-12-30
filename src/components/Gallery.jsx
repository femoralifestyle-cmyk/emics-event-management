import { Instagram } from './Icons'
import { BRAND, GALLERY } from '../data'

export default function Gallery() {
  return (
    <section id="gallery" className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow" data-reveal>
              Instagram
            </p>
            <h2
              className="display mt-5 text-[clamp(2.2rem,5vw,4.4rem)] uppercase text-forest"
              data-split
            >
              Follow our celebrations.
            </h2>
          </div>

          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            data-reveal
          >
            <Instagram className="h-4 w-4" />
            <span>{BRAND.instagramHandle}</span>
          </a>
        </div>

        <div
          className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6"
          data-stagger
        >
          {GALLERY.map((item, i) => (
            <a
              key={item.image + i}
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden"
              aria-label={`${item.label} on Instagram`}
            >
              <div className="media aspect-square w-full">
                <img
                  src={item.image}
                  alt={item.label}
                  width="800"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-forest/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <Instagram className="h-6 w-6 text-cream" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 text-center text-[0.62rem] uppercase tracking-[0.24em] text-forest/40">
          Tag us in your moments — {BRAND.instagramHandle}
        </p>
      </div>
    </section>
  )
}
