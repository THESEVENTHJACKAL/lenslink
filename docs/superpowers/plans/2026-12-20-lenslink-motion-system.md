# LensLink Motion System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a premium, restrained motion system across LensLink using native View Transitions for route/shared-image continuity, Framer Motion for stateful UI, and CSS for small interactions.

**Architecture:** Install `framer-motion@15.0.3` and wrap the app in a client `MotionProvider` using `LazyMotion` + `MotionConfig reducedMotion="user"`. Put reusable motion primitives in `src/components/motion/`; keep each page's `<main>` inside a page-level `PageTransition` because App Router layouts persist. Keep all animation GPU-friendly and preserve the existing aurora design, demo labels, forms, and data.

**Tech Stack:** Next.js 16.5.3 App Router, React 19.3.1, TypeScript, Tailwind CSS 4.3.3, framer-motion 15.0.3, React `<ViewTransition>`.

**Spec:** `docs/superpowers/specs/2026-12-20-lenslink-motion-system.md`

## Global Constraints

- Do not change copy, pricing, demo-only behavior, auth/payment/messaging scope, or visual identity.
- Install exactly `framer-motion@15.0.3`; do not add GSAP, Swiper, Lottie, or another animation library.
- Keep Next.js `16.5.3`, React `19.3.1`, and Tailwind `4.3.3`.
- Animate only `transform` and `opacity`, except `scaleX` progress indicators and the documented `block-size` none.
- Page transitions: <= 400ms. Micro-interactions: <= 300ms. Scroll reveals: 420ms. Stagger: 60ms.
- No bounce/overshoot, continuous aurora animation, parallax, or large directional travel.
- Respect `prefers-reduced-motion` in CSS and Framer Motion; keep all state changes visible without motion.
- Keep demo status messages in `role="status"` where they exist.
- The workspace is not a git repository; do not attempt commits or worktree steps.
- Verify with `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run check:motion`.

## Review Focus

| Risk | Pinning test |
|---|---|
| Reduced motion misses View Transition pseudo-elements or custom JS motion, leaving sensitive users with slides. | Task 2 asserts `::view-transition-old(*)`, `::view-transition-new(*)`, `::view-transition-group(*)`, and Task 3 asserts `MotionConfig reducedMotion="user"` via `npm run check:motion`. |
| New mobile menu or gallery lightbox traps focus incorrectly, lacks Escape handling, or leaves focus on a removed trigger. | Task 4 and Task 8 include keyboard-only verification steps for open, tab, Escape, and focus return. |
| Animated step transitions remount uncontrolled inputs and lose booking/onboarding data. | Task 9 and Task 10 include fill-back-and-forward verification; Task 10 converts onboarding fields to controlled state. |
| Persistent sticky header slides/flickers during route transitions or blocks clicks. | Task 4 asserts `viewTransitionName: "site-header"` and CSS isolation; Task 13 includes a desktop navigation visual check. |
| Skeleton-to-content swaps cause layout shift or are announced as content. | Task 7 and Task 12 use fixed-size skeleton primitives with `aria-hidden`; Task 13 includes a cold-cache check on `/photographers` and `/book/amara-studio`. |

## File Structure

### Create

- `src/lib/motion.ts` — shared durations, eases, stagger, and transition type constants.
- `src/components/motion-provider.tsx` — `LazyMotion` + `MotionConfig` client provider.
- `src/components/motion/reveal.tsx` — `Reveal`, `StaggerGroup`, `RevealItem`.
- `src/components/motion/image-reveal.tsx` — clipped image entrance wrapper.
- `src/components/motion/animated-panel.tsx` — conditional panel transition primitive.
- `src/components/motion/page-transition.tsx` — reusable type-keyed React `<ViewTransition>` wrapper.
- `src/components/gallery-lightbox.tsx` — keyboard-accessible portfolio lightbox.
- `src/components/photographer-gallery.tsx` — client gallery wrapper that owns lightbox state and renders the hero/portfolio images.
- `src/components/skeleton.tsx` — `Skeleton` and `SkeletonGrid` primitives.
- `src/components/dashboard/status-chip.tsx` — shared animated status chip.
- `src/app/loading.tsx`, `src/app/photographers/[slug]/loading.tsx`, `src/app/book/[slug]/loading.tsx`, `src/app/(auth)/register/loading.tsx` — route-level Suspense fallbacks.
- `scripts/check-motion.mjs` — static guard for motion structure and prohibited patterns.

### Modify

- `package.json`, `package-lock.json` — framer-motion dependency and `check:motion` script.
- `src/app/globals.css` — motion tokens, View Transition classes, reduced-motion coverage, hover/press/skeleton styles.
- `src/app/layout.tsx` — mount `MotionProvider`.
- `src/components/site-header.tsx` — client menu state, named persistent header, animated mobile drawer, transition-typed links.
- `src/components/photographer-card.tsx` — shared image transition name, card hover classes, typed profile link.
- `src/app/page.tsx`, `src/app/categories/page.tsx`, `src/app/about/page.tsx`, `src/app/pricing/page.tsx`, `src/app/how-it-works/page.tsx`, `src/app/support/page.tsx`, `src/app/admin/page.tsx` — page wrappers, reveals, typed links.
- `src/app/photographers/page.tsx` — page wrapper, reveals, typed links, shimmer skeletons, View Transition Suspense handoff.
- `src/app/photographers/[slug]/page.tsx` — page wrapper, shared hero image, gallery lightbox, reveals, typed links.
- `src/app/book/[slug]/page.tsx`, `src/components/booking-flow.tsx` — page wrapper and animated step/progress/success states.
- `src/app/onboarding/page.tsx`, `src/components/onboarding-flow.tsx` — page wrapper, animated step/progress/status states, controlled onboarding fields.
- `src/app/dashboard/page.tsx`, `src/app/dashboard/bookings/page.tsx`, `src/app/dashboard/messages/page.tsx`, `src/app/dashboard/photographer/page.tsx`, `src/app/dashboard/profile/page.tsx` — page wrappers, reveals, status chip, animated demo notices.
- `src/app/(auth)/login/page.tsx`, `src/app/(auth)/register/page.tsx`, `src/app/(auth)/register/register-form.tsx` — page wrappers, reveals, typed links.

---

### Task 1: Install Framer Motion and add the static motion guard

**Files:**
- Modify: `package.json`, `package-lock.json`
- Create: `scripts/check-motion.mjs`

**Interfaces:**
- Produces: `npm run check:motion`, which exits 0 when the current task's structural assertions pass.
- Consumes: nothing.

- [ ] **Step 1: Install the dependency**

Run: `npm install framer-motion@15.0.3`

Expected: `package.json` has `"framer-motion": "15.0.3"` under `dependencies`; `package-lock.json` updated.

- [ ] **Step 2: Add the script entry**

In `package.json`, add `"check:motion": "node scripts/check-motion.mjs"` to `scripts` without modifying existing scripts.

- [ ] **Step 3: Create the initial guard**

Implement `scripts/check-motion.mjs` using `node:fs` and `node:assert/strict`. It must:
  - assert `package.json` contains `"framer-motion": "15.0.3"`;
  - assert `package.json` contains `"check:motion": "node scripts/check-motion.mjs"`;
  - print `Motion guard passed` on success and exit 1 on assertion failure.

- [ ] **Step 4: Verify**

Run: `npm run check:motion && npm run typecheck`

Expected: both commands exit 0.

---

### Task 2: Add motion tokens and global CSS foundation

**Files:**
- Create: `src/lib/motion.ts`
- Modify: `src/app/globals.css`, `scripts/check-motion.mjs`

**Interfaces:**
- Produces:
  - `MOTION` with exact keys `micro`, `panel`, `reveal`, `page`, `image`.
  - `EASE_OUT: [number, number, number, number]` and `EASE_IN_OUT: [number, number, number, number]`.
  - `STAGGER: number`, `NAV_FORWARD: string[]`, `NAV_BACK: string[]`.
- Consumes: `framer-motion@15.0.3`.

- [ ] **Step 1: Define constants**

Create `src/lib/motion.ts` with exact values:
  - `MOTION = { micro: 0.16, panel: 0.22, reveal: 0.42, page: 0.32, image: 0.4 } as const`
  - `EASE_OUT = [0.22, 1, 0.36, 1]`
  - `EASE_IN_OUT = [0.65, 0, 0.35, 1]`
  - `STAGGER = 0.06`
  - `NAV_FORWARD = ["nav-forward"]`
  - `NAV_BACK = ["nav-back"]`

- [ ] **Step 2: Add CSS variables and View Transition classes**

In `src/app/globals.css`, add:
  - `--motion-exit: 150ms`, `--motion-enter: 210ms`, `--motion-move: 400ms`, `--motion-stagger: 60ms`;
  - `--ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1)`;
  - `@keyframes fade`, `@keyframes slide`, `@keyframes slide-y`, `@keyframes shimmer`;
  - classes `.fade-in`, `.fade-out`, `.nav-forward`, `.nav-back`, `.slide-up`, `.slide-down`, `.morph`;
  - `::view-transition { pointer-events: none; }`;
  - persistent header isolation for `site-header` using `display: none` on the old snapshot and `animation: none` on group/new;
  - `.skeleton` with transform-only shimmer and fixed-size children.

- [ ] **Step 3: Extend reduced motion**

Keep the existing reduced-motion block and add rules that set `animation-duration: 0s !important`, `animation-delay: 0s !important`, and `transition-duration: 0s !important` for:
  - `::view-transition-old(*)`, `::view-transition-new(*)`, `::view-transition-group(*)`;
  - `.skeleton::after` with `animation: none`;
  - all `Reveal`/card/button transform rules introduced in this plan.

- [ ] **Step 4: Add shared interaction styles**

Add:
  - `.btn-primary:active, .btn-secondary:active { transform: scale(0.985); }`;
  - `@media (hover: hover) and (pointer: fine)` hover lift of `translateY(-1px)` for buttons and `translateY(-2px)` for `.photographer-card`, `.surface-card`, category tiles, and support cards;
  - `.photographer-card__image` hover scale `1.035`;
  - pseudo-element opacity glow instead of animating `box-shadow`;
  - `:focus-visible` styles stay instant.

- [ ] **Step 5: Extend guard and verify**

Extend `scripts/check-motion.mjs` to assert `globals.css` contains the CSS variables, all seven View Transition classes, `site-header`, and the three reduced-motion View Transition selectors.

Run: `npm run check:motion && npm run lint && npm run typecheck`

Expected: all commands exit 0.

---

### Task 3: Add MotionProvider and reusable motion primitives

**Files:**
- Create: `src/components/motion-provider.tsx`, `src/components/motion/reveal.tsx`, `src/components/motion/image-reveal.tsx`, `src/components/motion/animated-panel.tsx`, `src/components/motion/page-transition.tsx`
- Modify: `src/app/layout.tsx`, `scripts/check-motion.mjs`

**Interfaces:**
- Consumes: `MOTION`, `EASE_OUT`, `EASE_IN_OUT`, `STAGGER` from `src/lib/motion.ts`.
- Produces:
  - `MotionProvider({ children }: { children: React.ReactNode }): React.JSX.Element`
  - `Reveal({ children, className?, delay?, y? }): React.JSX.Element`
  - `StaggerGroup({ children, className?, stagger? }): React.JSX.Element`
  - `RevealItem({ children, className? }): React.JSX.Element`
  - `ImageReveal({ children, className?, priority? }): React.JSX.Element`
  - `AnimatedPanel({ open, children, className?, origin?, id? }): React.JSX.Element`
  - `PageTransition({ children }): React.JSX.Element`

- [ ] **Step 1: Mount the provider**

Create `src/components/motion-provider.tsx` as a client component that wraps children in `<LazyMotion features={domAnimation} strict>` and `<MotionConfig reducedMotion="user">`. Modify `src/app/layout.tsx` to wrap `{children}` with `<MotionProvider>` while keeping the skip link, header, `div#main-content`, and footer unchanged.

- [ ] **Step 2: Implement Reveal primitives**

Create `src/components/motion/reveal.tsx` as a client component:
  - `Reveal` uses `useInView(ref, { once: true, amount: 0.15, margin: "0px 0px -8% 0px" })` and animates `opacity: 0 -> 1`, `y: 12 -> 0` over `MOTION.reveal` with `EASE_OUT`.
  - `StaggerGroup` uses `variants` with `staggerChildren: stagger ?? STAGGER` and `delayChildren: 0.04`.
  - `RevealItem` uses `opacity/y` variants compatible with `StaggerGroup`.
  - All three return `m.div` and honor reduced motion by using `initial={false}`.

- [ ] **Step 3: Implement ImageReveal**

Create `src/components/motion/image-reveal.tsx` as a client component. It returns an `m.div` with `overflow-hidden`, animates `opacity: 0 -> 1` and `scale: 1.04 -> 1` over `MOTION.image`, uses `useInView(..., { once: true, amount: 0.1 })`, and skips the scale when `priority` is true.

- [ ] **Step 4: Implement AnimatedPanel**

Create `src/components/motion/animated-panel.tsx` as a client component. It wraps children in `<AnimatePresence>` and renders the panel only when `open` is true. Panel animation: `opacity: 0 -> 1`, `y: origin === "top" ? -6 : 6 -> 0`, `scale: 0.98 -> 1`, exit `opacity: 0`, `scale: 0.99`, duration `MOTION.panel`, ease `EASE_OUT`. It does not add role/aria attributes; consumers provide them.

- [ ] **Step 5: Implement PageTransition**

Create `src/components/motion/page-transition.tsx` as a client component. It returns React `<ViewTransition>` with:
  - `enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}`
  - identical `exit` map
  - `default="none"`
  - no wrapping DOM element before the `ViewTransition`.

- [ ] **Step 6: Extend guard and verify**

Extend `scripts/check-motion.mjs` to assert the five new component files exist and that `motion-provider.tsx` contains both `LazyMotion` and `MotionConfig reducedMotion="user"`.

Run: `npm run check:motion && npm run lint && npm run typecheck`

Expected: all commands exit 0.

---

### Task 4: Animate navigation and anchor the persistent header

**Files:**
- Modify: `src/components/site-header.tsx`, `src/app/globals.css`, `scripts/check-motion.mjs`

**Interfaces:**
- Consumes: `AnimatedPanel`, `NAV_FORWARD` from earlier tasks.
- Produces: `SiteHeader` remains exported with no props and now has client-side menu state.

- [ ] **Step 1: Convert header to a client component**

Add `"use client";` to `src/components/site-header.tsx`. Add `const [menuOpen, setMenuOpen] = useState(false);`. Add `useEffect` listeners that close the menu on Escape and on pointerdown outside `header`.

- [ ] **Step 2: Anchor the header**

Set `style={{ viewTransitionName: "site-header" }}` on the `<header>` element. Do not add a wrapper element inside it.

- [ ] **Step 3: Add the mobile menu button and panel**

Replace the always-visible mobile nav block with a `md:hidden` button:
  - `aria-expanded={menuOpen}`
  - `aria-controls="mobile-navigation"`
  - label text `Menu`
  - render `<AnimatedPanel open={menuOpen} id="mobile-navigation" origin="top">` containing the existing mobile nav links and Sign in link.
  - Set focus to the first link when opened and return focus to the button when Escape closes it.

- [ ] **Step 4: Typed navigation links**

Add `transitionTypes={NAV_FORWARD}` to desktop nav links, Sign in links, logo link, primary CTA links, and mobile menu links. Keep existing labels and destinations unchanged.

- [ ] **Step 5: Extend guard and verify**

Extend `scripts/check-motion.mjs` to assert `site-header.tsx` contains `viewTransitionName`, `AnimatedPanel`, `aria-expanded`, and `NAV_FORWARD`.

Run keyboard check in dev:
  - Tab to Menu, press Enter: panel opens and focus moves inside.
  - Tab through links, press Escape: panel closes and focus returns to Menu.
  - Confirm desktop nav still works.

Run: `npm run check:motion && npm run lint && npm run typecheck`

Expected: all commands exit 0; keyboard behavior matches.

---

### Task 5: Wrap every page in PageTransition

**Files:**
- Modify all page files listed in File Structure under `src/app`, including `src/app/pricing/page.tsx`.

**Interfaces:**
- Consumes: `PageTransition({ children })`.
- Produces: each page's outermost content is `<PageTransition><main>...</main></PageTransition>`.

- [ ] **Step 1: Wrap each page**

For every page file listed in File Structure, import `PageTransition` and wrap the existing `<main>` (or page root) as the direct child of `<PageTransition>`. Do not add any DOM element between `PageTransition` and the page's root element.

- [ ] **Step 2: Typed links**

Add `transitionTypes={NAV_FORWARD}` to forward links in:
  - `src/app/page.tsx`: category links, popular links, All categories, Browse all photographers, Full process, photographer CTA.
  - `src/app/categories/page.tsx`: category cards.
  - `src/app/pricing/page.tsx`: replace the raw CTA `<a>` with `next/link` and add `NAV_FORWARD`.
  - `src/app/photographers/page.tsx`: clear filters link uses `NAV_BACK`; empty-state CTA uses `NAV_FORWARD`.
  - `src/app/photographers/[slug]/page.tsx`: Back to photographers and specialty links use `NAV_BACK`; booking CTA and similar profile links use `NAV_FORWARD`.
  - `src/app/book/[slug]/page.tsx`, `src/components/booking-flow.tsx`: Back to profile uses `NAV_BACK`; Browse photographers uses `NAV_FORWARD`.
  - Dashboard quick links use `NAV_FORWARD`.

- [ ] **Step 3: Extend guard and verify**

Extend `scripts/check-motion.mjs` with the exact page list and assert each contains `<PageTransition`. Assert `pricing/page.tsx` contains `from "next/link"` and no raw `<a`.

Run: `npm run check:motion && npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0; route build succeeds.

---

### Task 6: Add scroll reveals to marketing and info pages

**Files:**
- Modify: `src/app/page.tsx`, `src/app/categories/page.tsx`, `src/app/about/page.tsx`, `src/app/pricing/page.tsx`, `src/app/how-it-works/page.tsx`, `src/app/support/page.tsx`, `src/app/admin/page.tsx`.

**Interfaces:**
- Consumes: `Reveal`, `StaggerGroup`, `RevealItem`, `ImageReveal`.
- Produces: no new exports.

- [ ] **Step 1: Reveal page intros**

Wrap each page intro block (`section-label` + `h1` + intro copy) in `<StaggerGroup>` with `<RevealItem>` around each child block. Use default `STAGGER`.

- [ ] **Step 2: Reveal repeated content**

Use `<StaggerGroup>` around:
  - homepage category tiles, featured cards, step list, testimonials;
  - categories cards;
  - pricing cards;
  - how-it-works step lists;
  - support topic cards;
  - about value cards;
  - admin stat cards.

Use `<Reveal>` for standalone section headings and CTAs.

- [ ] **Step 3: Image reveals**

Wrap homepage hero image and category tile images in `<ImageReveal>`; set `priority` only on the hero image. Preserve all existing `next/image` `src`, `alt`, `fill`, `sizes`, and `priority` values.

- [ ] **Step 4: Verify**

Run in dev:
  - scroll each page top-to-bottom; sections reveal once with a 12px lift and no layout shift;
  - enable OS reduced motion; all content is immediately visible and static.

Run: `npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0; visual check matches.

---

### Task 7: Upgrade photographer cards and discover loading states

**Files:**
- Modify: `src/components/photographer-card.tsx`, `src/app/page.tsx`, `src/app/photographers/page.tsx`, `scripts/check-motion.mjs`.

**Interfaces:**
- Consumes: `Skeleton`, `SkeletonGrid`, `ViewTransition`, `NAV_FORWARD`.
- Produces: `PhotographerCard({ photographer, imageTransitionName? }: { photographer: PhotographerProfile; imageTransitionName?: string })`.

- [ ] **Step 1: Upgrade PhotographerCard**

Change props to include optional `imageTransitionName?: string`. Add classes `photographer-card` to `<article>` and `photographer-card__image` to the image's wrapper. When `imageTransitionName` is provided, wrap the `next/image` in `<ViewTransition name={imageTransitionName} share="morph" default="none">`; otherwise render the image directly. Add `transitionTypes={NAV_FORWARD}` to the profile Link. Keep all visible copy unchanged.

- [ ] **Step 2: Pass shared names**

In `src/app/page.tsx` and `src/app/photographers/page.tsx`, pass `imageTransitionName={`photographer-${photographer.slug}`}` to each `PhotographerCard`.

- [ ] **Step 3: Replace discover skeletons**

Import `SkeletonGrid` and replace `ResultsFallback` with a fixed-height `<SkeletonGrid count={6} />`. Replace the filters fallback with a `Skeleton` block of the same approximate height. Keep `aria-hidden="true"`.

- [ ] **Step 4: Animate Suspense handoff**

Wrap each fallback in `<ViewTransition exit="slide-down">` and each resolved boundary child in `<ViewTransition enter="slide-up" default="none">`. Keep simple string props, not type maps, for Suspense.

- [ ] **Step 5: Extend guard and verify**

Extend `scripts/check-motion.mjs` to assert `photographer-card.tsx` contains `imageTransitionName` and `share="morph"`, and that `photographers/page.tsx` contains no `animate-pulse`.

Run: `npm run check:motion && npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0.

---

### Task 8: Add shared hero image and portfolio lightbox

**Files:**
- Modify: `src/app/photographers/[slug]/page.tsx`
- Create: `src/components/gallery-lightbox.tsx`, `src/components/photographer-gallery.tsx`
- Modify: `scripts/check-motion.mjs`

**Interfaces:**
- Consumes: `GalleryLightbox`, `ImageReveal`.
- Produces:
  - `type GalleryImage = { src: string; alt: string }`
  - `GalleryLightbox({ images, initialIndex, open, onClose, onIndexChange }: { images: GalleryImage[]; initialIndex: number; open: boolean; onClose: () => void; onIndexChange: (index: number) => void }): React.JSX.Element`
  - `PhotographerGallery({ slug, cover, portfolio }: { slug: string; cover: GalleryImage; portfolio: GalleryImage[] }): React.JSX.Element`

- [ ] **Step 1: Create the lightbox**

Implement `src/components/gallery-lightbox.tsx` as a client component:
  - `AnimatePresence` wraps the dialog when `open`;
  - backdrop fades; panel animates `opacity`, `scale: 0.98 -> 1`, and `y: 8 -> 0`;
  - direction-aware prev/next image transitions using `x: -16/16 -> 0`;
  - `role="dialog"`, `aria-modal="true"`, labelled by the current image alt;
  - Escape closes, ArrowLeft/ArrowRight change index, focus is trapped, and focus returns to the trigger on close;
  - reduced motion skips scale/x.

- [ ] **Step 2: Create the gallery wrapper**

Create `src/components/photographer-gallery.tsx` as a client component. It owns `open` and `initialIndex` state, builds `galleryImages` as `[cover, ...portfolio]`, renders the cover and portfolio images as buttons that call `onIndexChange`/`onClose`, and renders `<GalleryLightbox images={galleryImages} initialIndex={initialIndex} open={open} onClose={onClose} onIndexChange={setInitialIndex} />`. Wrap the cover image in `<ViewTransition name={`photographer-${slug}`} share="morph" default="none">`.

- [ ] **Step 3: Replace the profile hero grid**

In `src/app/photographers/[slug]/page.tsx`, replace the current hero/portfolio grid block with `<PhotographerGallery slug={photographer.slug} cover={{ src: photographer.coverImageUrl, alt: `${photographer.displayName} featured work` }} portfolio={photographer.portfolio} />`. Keep the rest of the server page and metadata unchanged. Wrap non-hero portfolio images in `<ImageReveal>` inside `PhotographerGallery`; keep `priority` on the first portfolio image only. Keep the existing `sizes` and alt text.

- [ ] **Step 4: Extend guard and verify**

Extend `scripts/check-motion.mjs` to assert `gallery-lightbox.tsx` contains `role="dialog"`, `aria-modal`, `ArrowLeft`, and `Escape`; `photographer-gallery.tsx` contains `share="morph"` and `galleryImages`; and the profile page contains `<PhotographerGallery`.

Run keyboard check:
  - open an image, ArrowRight/ArrowLeft navigate, Tab stays inside dialog, Escape closes, focus returns to the image trigger.

Run: `npm run check:motion && npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0; keyboard check passes.

---

### Task 9: Animate booking steps, progress, and success state

**Files:**
- Modify: `src/components/booking-flow.tsx`, `src/app/book/[slug]/page.tsx`.

**Interfaces:**
- Consumes: `AnimatePresence`, `m`, `MOTION`, `EASE_OUT`.
- Produces: no new exports; existing `BookingFlow` props unchanged.

- [ ] **Step 1: Animate step panels**

Keep all existing state and validation. Replace the three conditional step fragments with one `<AnimatePresence mode="wait">` keyed by `step`. Animate panels with `opacity`, `x: stepDirection * 16 -> 0`, duration `MOTION.panel`, ease `EASE_OUT`. Track `stepDirection` in state: `1` for Continue, `-1` for Back.

- [ ] **Step 2: Animate progress**

Replace the step circles' static classes with `m.span` elements. Completed/current circles animate `scale: 1 -> 1.04 -> 1` without overshoot. Add a thin `m.div` progress bar under the `<ol>` using `scaleX: (step + 1) / steps.length`, `transformOrigin: "left"`, duration `MOTION.panel`. Keep `aria-label="Booking steps"` and add `aria-current="step"` to the current `<li>`.

- [ ] **Step 3: Animate success state**

Wrap the `submitted` branch in `AnimatePresence` with its own key. Animate `opacity`, `y: 12 -> 0`, duration `MOTION.reveal`. Keep all success copy and links unchanged.

- [ ] **Step 4: Verify state preservation**

Run in dev:
  - fill step 0, Continue, fill step 1, Back, Continue; all values persist;
  - submit and confirm the demo success copy remains;
  - enable reduced motion and confirm steps swap without x/y movement.

Run: `npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0; state preservation check passes.

---

### Task 10: Animate onboarding and preserve controlled form state

**Files:**
- Modify: `src/components/onboarding-flow.tsx`, `src/app/onboarding/page.tsx`.

**Interfaces:**
- Consumes: `AnimatePresence`, `m`, `MOTION`, `EASE_OUT`.
- Produces: no new exports; existing `OnboardingFlow` no props.

- [ ] **Step 1: Make onboarding fields controlled**

Add one `form` state object with exact keys: `fullName`, `email`, `password`, `bio`, `years`, `responseTime`, `categories`, `baseCity`, `serviceAreas`, `styleLine`, `packageName`, `price`, `duration`, `inclusions`, `availability`. Bind every existing input/select/textarea to these keys with `value`/`onChange`; `categories` is `string[]` toggled by the checkboxes. Keep existing `defaultValue` content as the initial state values.

- [ ] **Step 2: Animate step panels**

Add `stepDirection` state. Wrap steps 0–5 in `<AnimatePresence mode="wait">` keyed by `step`, with `opacity` and `x: stepDirection * 16 -> 0`, duration `MOTION.panel`, ease `EASE_OUT`.

- [ ] **Step 3: Animate progress and statuses**

Animate the vertical step rail circles with `m.span` scale `1 -> 1.04 -> 1` on the active step and add `aria-current="step"` to the active `<li>`. Wrap `uploadNote` and `saved` messages in `AnimatePresence` with `opacity`/`y: 6 -> 0`; preserve `role="status"`.

- [ ] **Step 4: Verify state preservation**

Run in dev:
  - enter values on step 0, Continue through steps, return to step 0, all values persist;
  - toggle categories and confirm selections persist;
  - Save draft still shows the demo status; Publish still routes to `/dashboard/photographer`;
  - reduced motion removes x/y movement.

Run: `npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0; state preservation check passes.

---

### Task 11: Animate dashboard cards, rows, and demo feedback

**Files:**
- Create: `src/components/dashboard/status-chip.tsx`
- Modify: `src/app/dashboard/page.tsx`, `src/app/dashboard/bookings/page.tsx`, `src/app/dashboard/messages/page.tsx`, `src/app/dashboard/photographer/page.tsx`, `src/app/dashboard/profile/page.tsx`.

**Interfaces:**
- Consumes: `Reveal`, `StaggerGroup`, `RevealItem`, `AnimatePresence`, `m`.
- Produces: `StatusChip({ status, tone? }: { status: string; tone?: "neutral" | "success" | "warning" }): React.JSX.Element`.

- [ ] **Step 1: Create StatusChip**

Implement `src/components/dashboard/status-chip.tsx` as a client component using `m.span` keyed by `status`, animating `opacity` and `y: 4 -> 0`, duration `MOTION.micro`. Preserve the existing visible status text. Replace the three duplicated local `Status` components in dashboard pages with `StatusChip`.

- [ ] **Step 2: Reveal dashboard sections**

Wrap stat cards, request rows, upcoming booking rows, and quick links in `StaggerGroup`/`RevealItem`. Keep all existing data and labels unchanged.

- [ ] **Step 3: Animate messages and profile feedback**

In `src/app/dashboard/messages/page.tsx`, wrap the sent-message `notice` in `AnimatePresence` with `role="status"`. In `src/app/dashboard/profile/page.tsx`, wrap the `saved` message the same way. Also animate the newest message bubble with `opacity`/`y: 6 -> 0`.

- [ ] **Step 4: Verify**

Run in dev:
  - send a demo message and confirm the notice slides/fades in and remains announced;
  - save profile settings and confirm the demo notice;
  - reduced motion removes y movement.

Run: `npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0; demo feedback still appears.

---

### Task 12: Add route-level skeletons and final static guard

**Files:**
- Create: `src/components/skeleton.tsx`, `src/app/loading.tsx`, `src/app/photographers/[slug]/loading.tsx`, `src/app/book/[slug]/loading.tsx`, `src/app/(auth)/register/loading.tsx`
- Modify: `src/app/(auth)/register/page.tsx`, `src/app/book/[slug]/page.tsx`, `scripts/check-motion.mjs`

**Interfaces:**
- Consumes: `ViewTransition`, `Skeleton`, `SkeletonGrid`.
- Produces:
  - `Skeleton({ className? }: { className?: string }): React.JSX.Element`
  - `SkeletonGrid({ count? }: { count?: number }): React.JSX.Element`

- [ ] **Step 1: Create skeleton primitives**

Implement `src/components/skeleton.tsx` with `.skeleton` class, fixed-size blocks, and `aria-hidden="true"`. `SkeletonGrid` renders `count` cards with an `aspect-[4/5]` image block and three text-line blocks.

- [ ] **Step 2: Add route loaders**

Create the four `loading.tsx` files. Each returns `<ViewTransition exit="slide-down">` around a layout-appropriate skeleton. Use `SkeletonGrid` for route grids and single-column `Skeleton` blocks for booking/register forms. Do not add `role="status"` to aria-hidden skeletons.

- [ ] **Step 3: Replace text fallbacks**

In `src/app/book/[slug]/page.tsx` and `src/app/(auth)/register/page.tsx`, replace the plain text fallbacks with the matching skeleton primitives. Keep Suspense behavior unchanged.

- [ ] **Step 4: Complete the static guard**

Extend `scripts/check-motion.mjs` to assert:
  - all page files contain `<PageTransition`;
  - no file under `src/` contains `animate-pulse`;
  - `site-header.tsx` contains `viewTransitionName`;
  - `photographer-card.tsx` contains `imageTransitionName` and `share="morph"`;
  - `gallery-lightbox.tsx` contains `role="dialog"` and `aria-modal`;
  - the four `loading.tsx` files exist;
  - `globals.css` contains `.skeleton` and the reduced-motion View Transition selectors.

- [ ] **Step 5: Verify**

Run: `npm run check:motion && npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0; guard output lists no missing patterns.

---

### Task 13: Final verification and polish

**Files:**
- Modify only if a check fails.

**Interfaces:**
- Consumes: all previous tasks.

- [ ] **Step 1: Automated verification**

Run: `npm run check:motion && npm run lint && npm run typecheck && npm run build`

Expected: all commands exit 0.

- [ ] **Step 2: Desktop navigation check**

In dev, navigate:
  - `/` -> featured photographer -> `/book/[slug]` -> success state;
  - `/photographers` -> photographer profile via card;
  - browser back and explicit in-page back links.

Expected:
  - typed navigations are short and directional; browser Back restores without animation, per React/Next behavior;
  - header stays fixed and does not flicker;
  - shared card image morphs into the profile hero;
  - no click is lost during transitions.

- [ ] **Step 3: Cold-cache loading check**

Open `/photographers` and `/book/amara-studio` with a cold cache. Expected: skeleton appears in the same approximate layout as final content, then content fades/slides in without CLS; skeletons are not announced.

- [ ] **Step 4: Accessibility check**

Enable OS reduced motion and repeat key flows. Then use keyboard only through:
  - header menu;
  - gallery lightbox;
  - booking steps;
  - onboarding steps;
  - dashboard message/profile notices.

Expected:
  - no directional/scale motion under reduced motion;
  - focus rings remain visible and instant;
  - Escape closes overlays and returns focus;
  - all demo notices remain visible and announced.

- [ ] **Step 5: Responsive check**

Check at 375px, 768px, and 1280px. Expected: no horizontal scroll, no clipped slides, hover effects do not trigger on touch, and all CTAs remain reachable.

Expected final result: no code changes needed after this step.

## Self-review

- Spec coverage: all 12 focus areas map to Tasks 2–12.
- Reduced motion is enforced in Task 2 and Task 3.
- Header persistence and page-level placement are covered in Task 4 and Task 5.
- Form state preservation is covered in Task 9 and Task 10.
- Loading/CLS is covered in Task 7 and Task 12.
- No animations change demo labels, auth/payment scope, or existing route destinations.
