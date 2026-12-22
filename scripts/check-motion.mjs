import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const pkgPath = path.join(root, "package.json");
const globalsPath = path.join(root, "src", "app", "globals.css");
const motionProviderPath = path.join(root, "src", "components", "motion-provider.tsx");
const siteHeaderPath = path.join(root, "src", "components", "site-header.tsx");

const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const globals = fs.readFileSync(globalsPath, "utf8");
const siteHeader = fs.readFileSync(siteHeaderPath, "utf8");

assert.equal(
  pkg.dependencies?.["framer-motion"],
  "15.0.3",
  'package.json must contain "framer-motion": "15.0.3" in dependencies',
);

assert.equal(
  pkg.scripts?.["check:motion"],
  "node scripts/check-motion.mjs",
  'package.json must contain "check:motion": "node scripts/check-motion.mjs" in scripts',
);

const requiredCssTokens = [
  "--motion-exit: 150ms",
  "--motion-enter: 210ms",
  "--motion-move: 400ms",
  "--motion-stagger: 60ms",
  "--ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1)",
  "--ease-base: cubic-bezier(0.22, 1, 0.36, 1)",
  "text-wrap: balance",
  ".tagline-word",
];

for (const token of requiredCssTokens) {
  assert(
    globals.includes(token),
    `globals.css must contain CSS token: ${token}`,
  );
}

const requiredViewTransitionClasses = [
  ".fade-in",
  ".fade-out",
  ".nav-forward",
  ".nav-back",
  ".slide-up",
  ".slide-down",
  ".morph",
];

for (const className of requiredViewTransitionClasses) {
  assert(
    globals.includes(className),
    `globals.css must contain View Transition class: ${className}`,
  );
}

assert(
  globals.includes("site-header"),
  "globals.css must contain site-header view transition isolation",
);

const requiredReducedMotionSelectors = [
  "::view-transition-old(*)",
  "::view-transition-new(*)",
  "::view-transition-group(*)",
];

for (const selector of requiredReducedMotionSelectors) {
  assert(
    globals.includes(selector),
    `globals.css must contain reduced-motion selector: ${selector}`,
  );
}

const requiredMotionFiles = [
  "src/components/motion-provider.tsx",
  "src/components/motion/reveal.tsx",
  "src/components/motion/image-reveal.tsx",
  "src/components/motion/animated-panel.tsx",
  "src/components/motion/page-transition.tsx",
];

for (const relativePath of requiredMotionFiles) {
  const fullPath = path.join(root, ...relativePath.split("/"));
  assert(fs.existsSync(fullPath), `Motion file must exist: ${relativePath}`);
}

const motionProvider = fs.readFileSync(motionProviderPath, "utf8");
assert(
  motionProvider.includes("LazyMotion"),
  "motion-provider.tsx must contain LazyMotion",
);
assert(
  motionProvider.includes('MotionConfig reducedMotion="user"') ||
    motionProvider.includes("MotionConfig reducedMotion='user'"),
  'motion-provider.tsx must contain MotionConfig reducedMotion="user"',
);

for (const relativePath of requiredMotionFiles.slice(1)) {
  const fullPath = path.join(root, ...relativePath.split("/"));
  const source = fs.readFileSync(fullPath, "utf8");
  assert(
    !/\bmotion\.[A-Za-z]/.test(source),
    `${relativePath} must use m.* with LazyMotion strict (no motion.*)`,
  );
}

const requiredHeaderPatterns = [
  ["viewTransitionName", "site-header.tsx must contain viewTransitionName"],
  ["AnimatedPanel", "site-header.tsx must contain AnimatedPanel"],
  ["aria-expanded", "site-header.tsx must contain aria-expanded"],
  ["NAV_FORWARD", "site-header.tsx must contain NAV_FORWARD"],
  ["ActiveNavMarker", "site-header.tsx must contain ActiveNavMarker"],
];

for (const [pattern, message] of requiredHeaderPatterns) {
  assert(siteHeader.includes(pattern), message);
}

const pageFiles = [
  "src/app/page.tsx",
  "src/app/categories/page.tsx",
  "src/app/about/page.tsx",
  "src/app/pricing/page.tsx",
  "src/app/how-it-works/page.tsx",
  "src/app/support/page.tsx",
  "src/app/admin/page.tsx",
  "src/app/photographers/page.tsx",
  "src/app/photographers/[slug]/page.tsx",
  "src/app/book/[slug]/page.tsx",
  "src/app/onboarding/page.tsx",
  "src/app/dashboard/page.tsx",
  "src/app/dashboard/bookings/page.tsx",
  "src/app/dashboard/messages/page.tsx",
  "src/app/dashboard/photographer/page.tsx",
  "src/app/dashboard/profile/page.tsx",
  "src/app/(auth)/login/page.tsx",
  "src/app/(auth)/register/page.tsx",
];

for (const relativePath of pageFiles) {
  const fullPath = path.join(root, ...relativePath.split("/"));
  assert(fs.existsSync(fullPath), `Page file must exist: ${relativePath}`);
  const source = fs.readFileSync(fullPath, "utf8");
  assert(
    source.includes("<PageTransition"),
    `${relativePath} must contain <PageTransition`,
  );
}

const pricingPath = path.join(root, "src", "app", "pricing", "page.tsx");
const pricingSource = fs.readFileSync(pricingPath, "utf8");
assert(
  pricingSource.includes('from "next/link"') || pricingSource.includes("from 'next/link'"),
  'pricing/page.tsx must contain from "next/link"',
);
assert(
  !/<a[\s>]/.test(pricingSource),
  "pricing/page.tsx must not contain a raw <a",
);


const photographerCardPath = path.join(root, "src", "components", "photographer-card.tsx");
const photographerCardSource = fs.readFileSync(photographerCardPath, "utf8");
assert(
  photographerCardSource.includes("imageTransitionName"),
  "photographer-card.tsx must contain imageTransitionName",
);
assert(
  photographerCardSource.includes('share="morph"') || photographerCardSource.includes("share='morph'"),
  'photographer-card.tsx must contain share="morph"',
);

const photographersPagePath = path.join(root, "src", "app", "photographers", "page.tsx");
const photographersPageSource = fs.readFileSync(photographersPagePath, "utf8");
assert(
  !photographersPageSource.includes("animate-pulse"),
  "photographers/page.tsx must not contain animate-pulse",
);

const galleryLightboxPath = path.join(root, "src", "components", "gallery-lightbox.tsx");
const galleryLightboxSource = fs.readFileSync(galleryLightboxPath, "utf8");
for (const pattern of ['role="dialog"', "aria-modal", "ArrowLeft", "Escape"]) {
  assert(
    galleryLightboxSource.includes(pattern),
    `gallery-lightbox.tsx must contain ${pattern}`,
  );
}

const photographerGalleryPath = path.join(root, "src", "components", "photographer-gallery.tsx");
const photographerGallerySource = fs.readFileSync(photographerGalleryPath, "utf8");
assert(
  photographerGallerySource.includes('share="morph"') || photographerGallerySource.includes("share='morph'"),
  'photographer-gallery.tsx must contain share="morph"',
);
assert(
  photographerGallerySource.includes("galleryImages"),
  "photographer-gallery.tsx must contain galleryImages",
);

const photographerProfilePath = path.join(root, "src", "app", "photographers", "[slug]", "page.tsx");
const photographerProfileSource = fs.readFileSync(photographerProfilePath, "utf8");
assert(
  photographerProfileSource.includes("<PhotographerGallery"),
  "photographers/[slug]/page.tsx must contain <PhotographerGallery",
);

const loadingFiles = [
  path.join(root, "src", "app", "loading.tsx"),
  path.join(root, "src", "app", "photographers", "[slug]", "loading.tsx"),
  path.join(root, "src", "app", "book", "[slug]", "loading.tsx"),
  path.join(root, "src", "app", "(auth)", "register", "loading.tsx"),
];
for (const file of loadingFiles) {
  assert(fs.existsSync(file), `missing loading file: ${path.relative(root, file)}`);
  const source = fs.readFileSync(file, "utf8");
  for (const token of ["ViewTransition", "slide-down"]) {
    assert(source.includes(token), `${path.relative(root, file)} must contain ${token}`);
  }
}

const skeletonPath = path.join(root, "src", "components", "skeleton.tsx");
const skeletonSource = fs.readFileSync(skeletonPath, "utf8");
for (const token of ["skeleton", 'aria-hidden="true"']) {
  assert(skeletonSource.includes(token), `skeleton.tsx must contain ${token}`);
}

const activeNavMarkerPath = path.join(root, "src", "components", "active-nav-marker.tsx");
assert(fs.existsSync(activeNavMarkerPath), "active-nav-marker.tsx must exist");
assert(
  fs.readFileSync(activeNavMarkerPath, "utf8").includes('aria-current", "page"'),
  "active-nav-marker.tsx must set aria-current to page",
);

const homeSource = fs.readFileSync(path.join(root, "src", "app", "page.tsx"), "utf8");
assert(
  homeSource.includes("<TaglineReveal"),
  "app/page.tsx must contain <TaglineReveal",
);

const taglinePath = path.join(root, "src", "components", "tagline-reveal.tsx");
assert(fs.existsSync(taglinePath), "tagline-reveal.tsx must exist");
const taglineSource = fs.readFileSync(taglinePath, "utf8");
for (const token of ["IntersectionObserver", "useReducedMotion", "tagline-word"]) {
  assert(taglineSource.includes(token), `tagline-reveal.tsx must contain ${token}`);
}
console.log("Motion guard passed");
