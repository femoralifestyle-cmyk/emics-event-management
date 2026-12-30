import { useEffect, useState } from 'react'
import { WhatsApp } from './Icons'
import { waLink } from '../data'

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Emics Event Management on WhatsApp"
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-3 transition-all duration-500 md:bottom-7 md:right-7 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <span className="hidden rounded-full bg-white/95 px-4 py-2 text-[0.65rem] uppercase tracking-[0.16em] text-forest shadow-lg backdrop-blur md:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1f8f5f] text-white shadow-[0_10px_30px_-8px_rgba(6,75,45,0.7)] transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#1f8f5f]/40" />
        <WhatsApp className="relative h-7 w-7" />
      </span>
    </a>
  )
}
