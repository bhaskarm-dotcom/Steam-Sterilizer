# Animation Guidelines

One system, two engines, clear split of responsibility:

| Engine | Used for |
|---|---|
| **GSAP + ScrollTrigger** | Anything tied to page load or scroll: hero timeline, reveals, split text, parallax, counters, gallery clip reveals, footer wordmark |
| **Motion for React** | Anything tied to React state: dropdown/mega menu, mobile menu, product filter layout, lightbox, form messages |
| **CSS transitions** | Simple hover/focus: buttons, cards, links, image zoom |
| **Lenis** | Eased wheel scrolling synced to GSAP's ticker (no snapping, no hijacking) |

## Primitives (`src/components/animations/`)
- `<Reveal variant="up|fade|left|right|clip|scale" stagger={n}>` — the only scroll-reveal wrapper.
- `<SplitHeading>` — masked word/char reveal for section titles (SplitText keeps `aria-label`).
- `<Parallax amount={14}>` — scrubbed image drift inside a clipped frame.
- `<Counter value>` — count-up; screen readers get the final value only.

## Timing & easing
- Entrances: `expo.out`, 0.8–1.3 s; staggers 0.06–0.12 s; text chars 0.018–0.022 s.
- Image clip reveals: `expo.out` / `expo.inOut`, 1.2–1.6 s.
- UI (menus/lightbox): 0.35–0.6 s, `cubic-bezier(0.16,1,0.3,1)`.
- Hero sequence completes in ≈ 2.4 s; content is readable from ≈ 0.8 s.

## Rules
1. Animate **transform, opacity, clip-path** only — no layout properties.
2. Every GSAP animation sits inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`.
3. Reduced motion: Lenis off, no reveals/parallax, CSS durations forced to ~0, marquee becomes a static wrap.
4. Pre-reveal hiding is CSS-gated on `html.js:not(.reduce-motion)` — content is never lost without JS.
5. Reveals fire `once`; only parallax/scrub effects stay live. The client-logo marquee is the single infinite animation and pauses on hover/focus.
6. No pinning or scroll-jacking.
