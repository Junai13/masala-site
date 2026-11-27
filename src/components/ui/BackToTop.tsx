import { useEffect, useRef, useState } from 'react'
import { subscribeScroll } from '../../lib/scene'
import { scrollToTarget } from '../../lib/smoothScroll'

const SHOW_AFTER = 300
const R = 22
const CIRC = 2 * Math.PI * R

/**
 * Floating back-to-top control. Hidden until the visitor scrolls ~300px,
 * then fades in at the bottom-right. The gold ring traces page progress.
 * Driven by the shared scroll director, so it works on every page and with
 * both smooth (Lenis) and native scrolling.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const ring = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const update = () => {
      const y = window.scrollY
      setVisible(y > SHOW_AFTER)
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      if (ring.current) ring.current.style.strokeDashoffset = String(CIRC * (1 - Math.min(1, y / max)))
    }
    update()
    // the scroll director covers Lenis; the native listener also catches
    // programmatic jumps, anchor links and browser restoration
    const off = subscribeScroll(update)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      off()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      data-cursor="hover"
      className={`group fixed bottom-5 right-4 z-[35] flex h-12 w-12 items-center justify-center rounded-full bg-[#0f0a07]/90 text-gold-soft shadow-[0_0_0_1px_rgba(212,162,76,0.35),0_0_24px_rgba(212,162,76,0.18),0_12px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition-[opacity,transform,box-shadow] duration-500 ease-[var(--ease-cinema)] hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(240,207,126,0.8),0_0_34px_rgba(232,163,58,0.45),0_16px_36px_rgba(0,0,0,0.6)] sm:bottom-7 sm:right-7 sm:h-14 sm:w-14 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg viewBox="0 0 52 52" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="26" cy="26" r={R} fill="none" stroke="rgba(212,162,76,0.15)" strokeWidth="1.5" />
        <circle
          ref={ring}
          cx="26"
          cy="26"
          r={R}
          fill="none"
          stroke="url(#btt-gold)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC}
        />
        <defs>
          <linearGradient id="btt-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6dc94" />
            <stop offset="1" stopColor="#d9531e" />
          </linearGradient>
        </defs>
      </svg>
      <svg viewBox="0 0 16 16" className="relative h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5" aria-hidden>
        <path d="M8 13.5V2.5M3 7.5l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
