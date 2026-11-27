# J.J Cravora — Cinematic 3D Spice Website

An immersive, scroll-driven 3D brand site for J.J Cravora spices. One jar is the main character from start to finish. It reveals itself, opens, pours its powder into a spice landscape, changes product on demand, and comes back for the finale.

**Stack:** React 19 · TypeScript · Vite · Three.js / React Three Fiber / Drei · GSAP + ScrollTrigger · Lenis · Tailwind CSS v4

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build → dist/
npm run preview    # serve the production build
npm run lint       # oxlint
```

Requires Node 20+.

## Before going live: replace the placeholders

Edit **`src/data/company.ts`**. The email (`hello@example.com`), phone (`+91 00000 00000`), address, hours and social links are placeholders. Any field left as an empty string is hidden.

Other content lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `products.ts` | The 8 products: label text, powder colours, description, flavour notes, pairings, garnish, net weight |
| `ingredients.ts` | Section 5 whole-spice close-ups |
| `content.ts` | Process steps, "Why choose us" pillars, dishes, nav links |

The site makes no certifications, statistics or awards claims. Add them only where they are genuine.

## How it works

```
src/
  App.tsx                      loader → intro choreography, WebGL detection & fallback
  lib/scene.ts                 scroll "director": per-section enter/progress/exit (no React renders)
  lib/smoothScroll.ts          Lenis ↔ GSAP ticker ↔ ScrollTrigger wiring
  lib/productStore.ts          selected product (useSyncExternalStore)
  components/three/            ONE fixed WebGL canvas for the whole page (lazy-loaded chunk)
    CinematicScrollScene.tsx   canvas, studio lights, camera rig, pauses rendering when off-screen
    SpiceBottle3D.tsx          procedural jar + pose system (hero → story → showcase → finale), reflection
    labelTexture.ts            the jar label painted on canvas (colour + gold-foil metalness map)
    PowderBurst.tsx            scroll-scrubbed GPU powder pour + layered spice dunes
    FloatingSpices.tsx         whole spices orbiting the jar, swapped per product
    IngredientStage.tsx        Section 5 vertical 3D spice carousel
    spiceGeometries.ts         procedural chilli, turmeric, coriander, pepper, cinnamon, cardamom
  components/sections/         the nine DOM sections
  components/ui/               navbar, loader, cursor, magnetic buttons, text reveals
```

- **Layering:** the canvas is `fixed` at `z-10` with `pointer-events: none`. Section backgrounds sit below it, so the jar floats in front of the giant hero headline, and section content sits above it at `z-20`. Opaque sections (journey, why us, dishes, contact) cover the canvas, and rendering pauses while nothing 3D is visible.
- **Powder pour:** every grain's position is a pure function of scroll progress, computed in the vertex shader. Scrolling back up rewinds it exactly, at no CPU cost.
- **No external 3D assets:** everything is procedural, so there is nothing heavy to download.

## Performance & accessibility

- Quality tiers (desktop / mobile / low-power) control particle counts, reflection and maximum DPR. Drei's `PerformanceMonitor` lowers DPR adaptively.
- `prefers-reduced-motion` turns off Lenis, the custom cursor, idle motion and long intros. All content stays reachable.
- If WebGL is unavailable or fails, the hero shows the product photograph (`public/images/jj-cravora-chilli-powder.png`).
- Keyboard: skip link, focus styles, arrow-key product tabs, and Escape closes the mobile menu.

## Contact form

There's no backend yet. The form validates its fields, then opens the visitor's email app with the enquiry filled in, addressed to `company.email`. To use a form service instead, replace the `onSubmit` handler in `src/components/sections/ContactSection.tsx`.
