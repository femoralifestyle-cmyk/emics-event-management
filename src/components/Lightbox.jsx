import { useEffect, useRef } from 'react'
import { ArrowRight, Close } from './Icons'

export default function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const closeRef = useRef(null)
  const item = items[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrev()
    }
    document.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, onNext, onPrev])

  if (!item) return null

  return (
    <div
      className="lightbox flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, ${item.category}`}
    >
      <div className="flex items-center justify-between px-5 py-5 text-cream md:px-10">
        <p className="text-[0.6rem] uppercase tracking-[0.26em] text-cream/50">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-cream transition-colors hover:bg-white hover:text-forest"
          aria-label="Close image viewer"
        >
          <Close />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 md:px-16">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous image"
          className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-cream transition-colors hover:bg-white hover:text-forest md:left-5"
        >
          <ArrowRight className="rotate-180" width="18" height="18" />
        </button>

        <figure className="flex max-h-[76vh] max-w-6xl flex-col items-center">
          <img
            key={item.image}
            src={item.image}
            alt={item.title}
            className="max-h-[68vh] w-auto max-w-full object-contain"
          />
          <figcaption className="mt-5 text-center">
            <p className="font-display text-xl text-cream md:text-2xl">{item.title}</p>
            <p className="mt-1 text-[0.58rem] uppercase tracking-[0.28em] text-cream/45">
              {item.category}
            </p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next image"
          className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-cream transition-colors hover:bg-white hover:text-forest md:right-5"
        >
          <ArrowRight width="18" height="18" />
        </button>
      </div>
    </div>
  )
}
