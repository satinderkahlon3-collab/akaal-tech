# Akaal Tech — Performance & Core Web Vitals Report (`PERFORMANCE_REPORT.md`)

**Branch:** `feat/premium-audit-upgrade`  
**Date:** 22 December 2026

---

## 1. Asset & Bundle Inventory
- **Zero framework overhead:** Static HTML + minimal CSS + vanilla JS (no React/Next.js/webpack bundle bloat).
- **Critical CSS:** `index.html` inlines critical styles for instant first paint; subpages share a single lightweight stylesheet (`assets/subpages.css`, ~7 KB).
- **JavaScript:**
  - `index.html`: GSAP 3.12.5 + ScrollTrigger loaded with `defer` from `cdnjs.cloudflare.com`, plus small inline reveal/accordion/copy scripts.
  - Subpages: ~450-byte inline mobile drawer toggle; `pay.html` loads `checkout.razorpay.com/v1/checkout.js` only on the checkout page.
- **Images (`assets/`):**
  - `logo-hero.jpg`: 100 KB (`fetchpriority="high"`, `decoding="sync"`, explicit `width="680" height="706"`)
  - `work-gurlal.jpg`: 68 KB (`loading="lazy"`, `decoding="async"`, explicit `width="460" height="822"`)
  - `work-hangries.jpg`: 68 KB (`loading="lazy"`, `decoding="async"`, explicit `width="460" height="847"`)
  - `work-aurelia.jpg`: 35 KB (`loading="lazy"`, `decoding="async"`, explicit `width="460" height="837"`)
  - `work-forma.jpg`: 42 KB (`loading="lazy"`, `decoding="async"`, explicit `width="460" height="837"`)

## 2. Core Web Vitals Safeguards
- **LCP (Largest Contentful Paint):** Hero image (`logo-hero.jpg`) is marked `fetchpriority="high"` with `decoding="sync"`, and critical hero CSS is inline in `<head>`.
- **CLS (Cumulative Layout Shift):** All images include explicit `width`, `height`, and CSS `aspect-ratio` containers (`.phone-frame img`, `.work-shot`). Google Fonts load asynchronously with `media="print" onload="this.media='all'"` + `preconnect` + `system-ui` fallback.
- **INP (Interaction to Next Paint):** Lightweight event listeners; no heavy main-thread hydration; animations respect `@media (prefers-reduced-motion: reduce)`.
