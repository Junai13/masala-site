import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../../data/content'
import { lockScroll, scrollToTarget } from '../../lib/smoothScroll'
import { scene, subscribeScroll } from '../../lib/scene'
import { Logo } from './Logo'

export function Navbar({ visible }: { visible: boolean }) {
  const bar = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const [active, setActive] = useState('')

  // hide on scroll down, reveal on scroll up; frosted after the hero
  useEffect(() => {
    let lastY = 0
    let hidden = false
    return subscribeScroll(() => {
      const y = scene.scrollY
      const down = y > lastY + 4
      const up = y < lastY - 4
      if (down && y > scene.vh * 0.6 && !hidden) {
        hidden = true
        gsap.to(bar.current, { yPercent: -110, duration: 0.6, ease: 'power3.inOut' })
      } else if ((up || y < 80) && hidden) {
        hidden = false
        gsap.to(bar.current, { yPercent: 0, duration: 0.6, ease: 'power3.out' })
      }
      if (down || up) lastY = y
      setSolid(y > scene.vh * 0.8)
      const s = scene.sections
      const current =
        s.contact.enter > 0.5
          ? '#contact'
          : s.food.enter > 0.5
            ? '#food'
            : s.ingredients.enter > 0.5
              ? '#ingredients'
              : s.process.enter > 0.5
                ? '#process'
                : s.products.enter > 0.5
                  ? '#products'
                  : s.story.enter > 0.5
                    ? '#story'
                    : ''
      setActive(current)
    })
  }, [])

  useEffect(() => {
    if (!visible) return
    gsap.fromTo(bar.current, { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.6 })
  }, [visible])

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    gsap.fromTo('.menu-link', { yPercent: 120 }, { yPercent: 0, stagger: 0.06, duration: 0.9, ease: 'expo.out', delay: 0.15 })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToTarget(href))
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[95] rounded bg-gold px-4 py-2 text-coal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 opacity-0 transition-[background-color,backdrop-filter,border-color] duration-700 ${
          solid ? 'border-b border-cream/5 bg-coal/55 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex h-18 max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12" aria-label="Primary">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              go('#top')
            }}
            aria-label="J.J Cravora — back to top"
            data-cursor="hover"
          >
            <Logo compact />
          </a>
          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className={`group relative py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 ${
                    active === l.href ? 'text-gold-soft' : 'text-cream/75 hover:text-cream'
                  }`}
                  aria-current={active === l.href ? 'true' : undefined}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ease-[var(--ease-cinema)] ${
                      active === l.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go('#contact')
              }}
              className="hidden rounded-full border border-gold/40 px-5 py-2.5 text-[0.66rem] font-bold uppercase tracking-[0.24em] text-cream transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-coal sm:inline-block"
            >
              Contact
            </a>
            <button
              className="relative flex h-11 w-11 items-center justify-center lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <span className={`absolute h-px w-6 bg-cream transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-px w-6 bg-cream transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-coal/97 px-6 pb-10 pt-28 backdrop-blur-xl transition-[clip-path] duration-700 ease-[var(--ease-cinema)] lg:hidden ${
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="space-y-2">
          {[...navLinks, { label: 'Contact', href: '#contact' }].map((l, i) => (
            <li key={l.href} className="overflow-hidden">
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault()
                  go(l.href)
                }}
                className="menu-link display flex items-baseline gap-4 text-5xl text-cream"
              >
                <span className="font-sans text-xs tracking-widest text-gold">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="eyebrow">Pure Spice. Real Taste.</p>
      </div>
    </>
  )
}
