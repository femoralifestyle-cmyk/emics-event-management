import { useState } from 'react'

/**
 * Client logo.
 * /images/logo-white.png for dark backgrounds, /images/logo-green.png for light ones.
 * Both files are built by scripts/build-logo.mjs. If they are missing, a simple
 * text wordmark is shown instead so the layout never breaks.
 */
const SIZES = {
  header: 'h-11 md:h-14',
  footer: 'h-12 md:h-16',
  loader: 'h-16 md:h-20',
}

export default function Logo({ light = false, size = 'header', className = '' }) {
  const [ok, setOk] = useState(true)
  const height = SIZES[size] ?? SIZES.header

  if (!ok) {
    return (
      <span
        className={`inline-flex items-center gap-2.5 ${className}`}
        role="img"
        aria-label="Emics Event Management"
      >
        <svg
          viewBox="0 0 40 40"
          className={`h-10 w-10 shrink-0 md:h-11 md:w-11 ${light ? 'text-cream' : 'text-forest'}`}
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeOpacity="0.35" />
          <circle cx="20" cy="20" r="15.5" fill="none" stroke="currentColor" strokeOpacity="0.18" />
          <path
            d="M14.6 13.4v13.2M14.6 13.4h11.2M14.6 20h9M14.6 26.6h11.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className={`flex flex-col leading-none ${light ? 'text-cream' : 'text-forest'}`}>
          <span className="font-display text-[1.5rem] font-semibold tracking-[0.14em] md:text-[1.65rem]">
            EMICS
          </span>
          <span className="mt-[0.35rem] text-[0.44rem] font-medium tracking-[0.3em] opacity-75 md:text-[0.48rem]">
            EVENT MANAGEMENT
          </span>
        </span>
      </span>
    )
  }

  const img = `w-auto shrink-0 transition-opacity duration-500 ${height}`

  return (
    <span className={`inline-flex items-center ${className}`} role="img" aria-label="Emics Event Management">
      <span className="relative inline-grid">
        <img
          src="/images/logo-white.png"
          alt=""
          width="900"
          height="346"
          fetchPriority="high"
          onError={() => setOk(false)}
          className={`col-start-1 row-start-1 ${img} ${light ? 'opacity-100' : 'opacity-0'}`}
        />
        <img
          src="/images/logo-green.png"
          alt=""
          width="900"
          height="346"
          onError={() => setOk(false)}
          className={`col-start-1 row-start-1 ${img} ${light ? 'opacity-0' : 'opacity-100'}`}
        />
      </span>
    </span>
  )
}
