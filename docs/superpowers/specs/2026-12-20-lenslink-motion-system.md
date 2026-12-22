# LensLink Motion System Spec

**Date:** 2026-12-20

**Goal:** Make the LensLink photographer marketplace feel premium, calm, and intentional through a consistent animation system that preserves the existing aurora visual identity and demo-only behavior.

## Audit finding

- No animation library is installed.
- Current motion is limited to CSS `transition`, Tailwind `animate-pulse`, and a few transform utilities.
- Next.js 16.5.3 supports React's native `<ViewTransition>` without extra configuration.
- All animation additions must stay in the existing aurora palette and glass-surface visual identity. No layout, copy, or demo-only behavior changes.

## Strategy

Use motion to communicate continuity, not decoration:

- **Routes:** native View Transitions for short directional page changes and shared photographer-image continuity.
- **Components:** `framer-motion` for stateful transitions, galleries, multi-step forms, conditional panels, and staggered reveals.
- **Micro-interactions:** CSS for hover, press, focus, and skeletons.
- No bounce, looping background motion, excessive parallax, or large travel distances.

## Implementation map

| Focus area | Treatment |
|---|---|
| Page transitions | Reusable type-keyed `<ViewTransition>` on pages; `nav-forward` for deeper navigation and `nav-back` for explicit returns; persistent header isolation. |
| Scroll reveals | Reusable `Reveal`/`StaggerGroup` wrappers: 10–16px lift, fade in, 400–500ms `ease-out`, staggered 50–70ms, once per element. |
| Image reveals | `ImageReveal` with clipped container, subtle `scale(1.04) → 1`, opacity fade, no blur-heavy effects. |
| Photographer cards | Hover-only lift and image zoom, border glow through pseudo-element opacity, focus-visible parity, disabled on touch. |
| Gallery | Keyboard-accessible lightbox with `AnimatePresence`; next/previous direction-aware transitions; Escape and arrow-key support. |
| Navigation | Animated mobile drawer and category dropdown with origin-aware scale/fade, 160–220ms `ease-out`, outside-click and Escape handling. |
| Booking/onboarding | Step content cross-slides ±16px with `AnimatePresence mode="wait"`; progress bar and step dots animate via `scaleX`/opacity; success panels enter gently. |
| Buttons | Global press feedback `scale(0.985)`, subtle hover lift/glow, instant focus rings, no spring overshoot. |
| Modals/dropdowns | Shared `AnimatedPanel` primitive for conditional surfaces, with paired overlay/content timing and focus-safe markup. |
| Loading | Discover Suspense and dynamic-route loaders use View Transition reveals; shimmer skeletons use transform-only CSS instead of opacity pulsing. |
| Dashboards | Filter/result changes animate with `AnimatePresence`; rows and cards use `layout="position"`; demo confirmations slide up as accessible status messages. |
| Entrance/exit | Every conditionally mounted surface gets explicit `initial`, `animate`, and `exit` states; no elements disappear instantly. |

## Performance constraints

- Animate only `transform` and `opacity`, except carefully scoped `scaleX` progress bars.
- Use `LazyMotion` with `m` components where practical to keep the JS cost low.
- Keep page transitions under 400ms, micro-interactions under 300ms.
- Cap stagger to roughly 4 visible items.
- Avoid animating shadows directly; use pseudo-element opacity for glow.
- Keep Server Components as Server Components; client motion wrappers accept `children`.

## Accessibility constraints

- `MotionConfig reducedMotion="user"` plus global `@media (prefers-reduced-motion: reduce)` rules.
- Reduced motion removes directional slides, parallax, scale, shimmer, and long staggers; state changes remain visible through short opacity changes where allowed.
- Focus indicators remain instant.
- No animation on keyboard arrow navigation or tab focus.
- Lightbox and menus use proper roles, labels, Escape handling, and visible focus states.
- Demo status messages remain announced to assistive technology.

## Verification requirements

- `npm run lint`, `npm run typecheck`, `npm run build`.
- Manual checks in dev on desktop and mobile widths.
- Keyboard-only pass through nav, gallery, booking, onboarding, and dashboards.
- Reduced-motion pass with OS preference enabled.
- Confirm all CTAs, demo labels, and existing functionality still work.
