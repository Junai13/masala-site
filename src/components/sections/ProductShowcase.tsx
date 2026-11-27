import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react'
import { products } from '../../data/products'
import { productStore, useProductIndex } from '../../lib/productStore'
import { scene } from '../../lib/scene'
import { scrollToTarget } from '../../lib/smoothScroll'
import { MagneticButton } from '../ui/MagneticButton'
import { RevealText } from '../ui/RevealText'

/**
 * Section 3 — the jar (WebGL, left) is the product. Selecting a spice spins
 * the jar, repaints its label, re-colours the powder and swaps the whole
 * spices orbiting it; the editorial panel on the right re-animates.
 */
export function ProductShowcase() {
  const index = useProductIndex()
  const product = products[index]
  const root = useRef<HTMLElement>(null)
  const info = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; t: number } | null>(null)

  useGSAP(
    () => {
      if (scene.reducedMotion) return
      gsap.fromTo(
        '.pi-anim',
        { y: 28, opacity: 0, filter: 'blur(6px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.06, ease: 'power3.out', delay: 0.25 },
      )
    },
    { scope: info, dependencies: [index] },
  )

  const go = (i: number) => productStore.set(i)

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(index + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(index - 1)
    }
  }

  return (
    <section
      id="products"
      ref={root}
      data-section="products"
      className="relative min-h-svh overflow-hidden md:h-svh md:min-h-[720px]"
      aria-label="Explore our spices"
      style={{ ['--accent' as string]: product.powder }}
    >
      {/* backdrop glow tinted by the active product (below the canvas) */}
      <div aria-hidden className="absolute inset-0 bg-[#140b06]" />
      <div
        aria-hidden
        className="absolute inset-0 transition-[background] duration-1000"
        style={{
          background: `radial-gradient(ellipse 45% 55% at ${scene.isMobile ? '50% 26%' : '29% 50%'}, ${product.powder}38, transparent 70%)`,
        }}
      />
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#1d0d05] to-transparent" />

      {/* drag surface over the jar */}
      <div
        className="absolute left-0 top-0 z-20 h-[46svh] w-full touch-pan-y md:h-full md:w-1/2"
        data-cursor="Drag"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, t: performance.now() }
          ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (!drag.current) return
          const dx = e.clientX - drag.current.x
          const now = performance.now()
          const dt = Math.max(16, now - drag.current.t)
          scene.dragVelocity = (dx / dt) * 18
          drag.current = { x: e.clientX, t: now }
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        aria-hidden
      />

      <div className="relative z-20 mx-auto grid h-full max-w-[1600px] grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto] px-5 pb-8 pt-24 sm:px-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:grid-rows-[1fr_auto] lg:px-12 lg:pt-28">
        <div className="pointer-events-none md:col-start-1 md:row-start-1">
          <p className="eyebrow">03 — Explore our spices</p>
          <RevealText
            className="display mt-3 text-[clamp(2rem,3.6vw,3.6rem)] text-cream"
            lines={[<span key="a">One jar.</span>, <span key="b" className="italic text-cream/60">Eight stories.</span>]}
          />
        </div>

        {/* spacer for the jar on mobile */}
        <div className="h-[30svh] md:hidden" aria-hidden />

        <div ref={info} className="relative md:col-start-2 md:row-span-1 md:row-start-1 md:self-center" aria-live="polite">
          <p className="pi-anim font-brand text-sm tracking-[0.3em] text-gold">
            {String(index + 1).padStart(2, '0')} <span className="text-cream/30">/ {String(products.length).padStart(2, '0')}</span>
          </p>
          <h3 className="pi-anim display mt-3 text-[clamp(3rem,6.6vw,7rem)] text-cream">
            {product.line1.charAt(0) + product.line1.slice(1).toLowerCase()}
            <span className="block italic" style={{ color: product.powder, filter: 'brightness(1.25) saturate(1.1)' }}>
              {product.line2.charAt(0) + product.line2.slice(1).toLowerCase()}
            </span>
          </h3>
          <p className="pi-anim mt-6 max-w-md text-[0.98rem] leading-relaxed text-cream/75">{product.description}</p>

          <div className="pi-anim mt-8 grid max-w-md grid-cols-2 gap-8 border-t border-cream/10 pt-6">
            <div>
              <p className="eyebrow mb-3 text-[0.62rem]">Flavour notes</p>
              <ul className="space-y-1.5 text-sm text-cream/85">
                {product.notes.map((n) => (
                  <li key={n} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: product.powder }} />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-3 text-[0.62rem]">Best with</p>
              <ul className="space-y-1.5 text-sm text-cream/85">
                {product.pairs.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pi-anim mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={() => scrollToTarget('#contact')}>Enquire now</MagneticButton>
            <div className="flex gap-2">
              <button
                onClick={() => go(index - 1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                aria-label="Previous spice"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                  <path d="M15 8H2M7 3 2 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <button
                onClick={() => go(index + 1)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                aria-label="Next spice"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
                  <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* cinematic selector */}
        <div className="mt-10 md:col-span-2 md:row-start-2 md:mt-0">
          <div
            role="tablist"
            aria-label="Choose a spice"
            onKeyDown={onKey}
            className="-mx-5 flex snap-x gap-1 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 md:justify-between"
          >
            {products.map((p, i) => {
              const active = i === index
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => go(i)}
                  className="group relative shrink-0 snap-start px-3 pb-4 pt-3 text-left md:flex-1"
                >
                  <span
                    className={`absolute inset-x-3 bottom-0 h-px origin-left transition-transform duration-700 ease-[var(--ease-cinema)] ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                    }`}
                    style={{ background: p.powder }}
                  />
                  <span className="mb-2 flex items-center gap-2">
                    <span
                      className={`h-3 w-3 rounded-full ring-1 ring-cream/20 transition-transform duration-500 ${active ? 'scale-125' : ''}`}
                      style={{ background: `radial-gradient(circle at 35% 30%, #fff6, ${p.powder} 45%, ${p.powderDeep})` }}
                    />
                    <span className="text-[0.6rem] font-bold tracking-[0.2em] text-cream/40">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <span
                    className={`block whitespace-nowrap font-display text-lg transition-colors duration-500 lg:text-xl ${
                      active ? 'text-cream' : 'text-cream/45 group-hover:text-cream/80'
                    }`}
                  >
                    {p.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
