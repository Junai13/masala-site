import { gsap } from 'gsap'
import { Component, lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react'
import { ContactSection } from './components/sections/ContactSection'
import { FinalCTA } from './components/sections/FinalCTA'
import { FoodExperience } from './components/sections/FoodExperience'
import { Footer } from './components/sections/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { IngredientShowcase } from './components/sections/IngredientShowcase'
import { ManufacturingSection } from './components/sections/ManufacturingSection'
import { ProductShowcase } from './components/sections/ProductShowcase'
import { SpiceStorySection } from './components/sections/SpiceStorySection'
import { WhyChooseUs } from './components/sections/WhyChooseUs'
import { qualityFor } from './components/three/quality'
import { Cursor } from './components/ui/Cursor'
import { Loader } from './components/ui/Loader'
import { Navbar } from './components/ui/Navbar'
import { detectWebGL, isLowPower, isMobileViewport, isTouchDevice, prefersReducedMotion } from './lib/device'
import { measureSections, scene } from './lib/scene'
import { initSmoothScroll } from './lib/smoothScroll'

// The 3D layer is the heaviest chunk — load it in parallel with the loader.
const CinematicScrollScene = lazy(() => import('./components/three/CinematicScrollScene'))

/** If WebGL fails at runtime, fall back to the photographic hero. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('[3D] scene disabled:', error)
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/** Read once at startup, before the first render. */
function readEnvironment() {
  const reduced = prefersReducedMotion()
  const mobile = isMobileViewport()
  const touch = isTouchDevice()
  scene.reducedMotion = reduced
  scene.isMobile = mobile
  scene.isTouch = touch
  return { reduced, mobile, touch, webgl: detectWebGL(), lowPower: isLowPower() }
}
const env = readEnvironment()
const quality = qualityFor(env.mobile, env.lowPower)

export default function App() {

  const [webglOk, setWebglOk] = useState(env.webgl)
  const [sceneReady, setSceneReady] = useState(!env.webgl)
  const [fontsReady, setFontsReady] = useState(false)
  const [intro, setIntro] = useState(false)


  // smooth scroll + director
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    return initSmoothScroll(env.reduced)
  }, [])

  // fonts must be ready before the jar label is painted & layout measured
  useEffect(() => {
    let alive = true
    const timeout = window.setTimeout(() => alive && setFontsReady(true), 4000)
    Promise.all([
      document.fonts.load('600 96px Cinzel'),
      document.fonts.load('700 92px "Cormorant Garamond"'),
      document.fonts.load('italic 600 92px "Cormorant Garamond"'),
      document.fonts.load('600 30px Manrope'),
    ])
      .catch(() => undefined)
      .finally(() => {
        if (!alive) return
        window.clearTimeout(timeout)
        setFontsReady(true)
      })
    return () => {
      alive = false
      window.clearTimeout(timeout)
    }
  }, [])

  // never let a slow GPU hold the curtain closed forever
  useEffect(() => {
    const t = window.setTimeout(() => setSceneReady(true), 9000)
    return () => window.clearTimeout(t)
  }, [])

  // pointer for parallax
  useEffect(() => {
    if (env.touch) return
    const move = (e: PointerEvent) => {
      scene.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      scene.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const startIntro = useCallback(() => {
    setIntro(true)
    measureSections()
    gsap.to(scene, { intro: 1, duration: env.reduced ? 0.01 : 3.4, ease: 'power2.out' })
  }, [])

  const onSceneError = useCallback(() => {
    setWebglOk(false)
    setSceneReady(true)
  }, [])

  return (
    <div className="grain">
      <Loader ready={fontsReady && sceneReady} onDone={startIntro} />
      {!env.touch && !env.reduced && <Cursor />}
      <Navbar visible={intro} />

      {webglOk && fontsReady && (
        <div className="pointer-events-none fixed inset-0 z-10" aria-hidden>
          <SceneBoundary onError={onSceneError}>
            <Suspense fallback={null}>
              <CinematicScrollScene quality={quality} onReady={() => setSceneReady(true)} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}

      <main id="main">
        <HeroSection ready={intro} fallback={!webglOk} />
        <SpiceStorySection />
        <ProductShowcase />
        <ManufacturingSection />
        <IngredientShowcase />
        <WhyChooseUs />
        <FoodExperience />
        <FinalCTA />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
