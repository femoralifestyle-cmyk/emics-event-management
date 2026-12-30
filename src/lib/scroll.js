let lenis = null

export const setLenis = (instance) => {
  lenis = instance
}

export const getLenis = () => lenis

export function scrollToHash(hash, offset = -70) {
  const el = typeof hash === 'string' ? document.querySelector(hash) : hash
  if (!el) return
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.25 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

export function lockScroll(lock) {
  if (lenis) lock ? lenis.stop() : lenis.start()
  document.documentElement.classList.toggle('no-scroll', lock)
}
