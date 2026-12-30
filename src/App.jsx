import { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Work from './components/Work'
import Why from './components/Why'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

import { splitWords } from './lib/split'
import { initMotion, prefersReducedMotion } from './lib/motion'
import { lockScroll, scrollToHash, setLenis } from './lib/scroll'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [enquiry, setEnquiry] = useState(null)

  const handleLoaded = useCallback(() => setLoaded(true), [])

  useEffect(() => {
    document.querySelectorAll('[data-split]').forEach(splitWords)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true })
    setLenis(lenis)
    const raf = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    lockScroll(false)
    if (prefersReducedMotion()) return
    document.querySelectorAll('[data-split]').forEach(splitWords)
    const cleanup = initMotion()
    return cleanup
  }, [loaded])

  useEffect(() => {
    if (loaded) return
    lockScroll(true)
  }, [loaded])

  const handleEnquire = useCallback((type) => {
    setEnquiry({ type, at: Date.now() })
    scrollToHash('#contact')
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:bg-forest focus:px-5 focus:py-3 focus:text-xs focus:uppercase focus:tracking-widest focus:text-white"
      >
        Skip to content
      </a>

      {!loaded && <Preloader onDone={handleLoaded} />}

      <Navbar />

      <main id="main">
        <Hero ready={loaded} />
        <Marquee />
        <About />
        <Services onEnquire={handleEnquire} />
        <Work />
        <Why />
        <Gallery />
        <Contact preset={enquiry} />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}
