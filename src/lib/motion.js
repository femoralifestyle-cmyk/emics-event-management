import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function initMotion() {
  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-split]').forEach((el) => {
      if (el.closest('#home')) return
      const words = el.querySelectorAll('.word-inner')
      if (!words.length) return
      gsap.from(words, {
        yPercent: 115,
        duration: 1.05,
        stagger: 0.04,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })

    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      const delay = parseFloat(el.dataset.revealDelay || '0')
      gsap.from(el, {
        y: 40,
        opacity: 0,
        duration: 1,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 94%', once: true },
      })
    })

    gsap.utils.toArray('[data-stagger]').forEach((group) => {
      const items = Array.from(group.children)
      if (!items.length) return
      gsap.from(items, {
        y: 48,
        opacity: 0,
        duration: 1,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: group, start: 'top 88%', once: true },
      })
    })

    gsap.utils.toArray('[data-line]').forEach((el) => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.3,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        },
      )
    })

    gsap.utils.toArray('[data-parallax]').forEach((img) => {
      const amount = parseFloat(img.dataset.parallax || '10')
      gsap.fromTo(
        img,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('[data-parallax-wrap]') || img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })

    gsap.utils.toArray('[data-img-scale]').forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.18 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      )
    })
  })

  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  const timer = window.setTimeout(refresh, 1200)

  return () => {
    window.clearTimeout(timer)
    window.removeEventListener('load', refresh)
    ctx.revert()
  }
}
