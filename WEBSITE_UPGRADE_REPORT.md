# Akaal Tech — Website Upgrade Report (`WEBSITE_UPGRADE_REPORT.md`)

**Branch:** `feat/premium-audit-upgrade` (production `main` untouched)  
**Date:** 22 December 2026

---

## 1. Summary of Implemented Upgrades

### A. Service Architecture (`index.html`)
Restructured the Services section (`#services`) so **Website Design & Development** is the primary featured service (`/01`, full-width featured card on desktop), followed by a balanced 2×2 grid for:
- `/02` **AI Video Advertising** (animated reels in Punjabi, Hindi & English + Meta & Google Ads + links to `/animated-reels-creation/`, `/instagram-ads-management/`, and the 3 Instagram reel demos)
- `/03` **AI Automation** (lead capture, enquiry routing, WhatsApp/email workflows)
- `/04` **AI Agents** (24/7 guided service/package assistants in English, Hindi, or Punjabi)
- `/05` **Custom Digital Solutions** (interactive UI, Razorpay checkout, Vercel Serverless APIs)

Preserved 100% of existing business facts, pricing (`₹9,999`, `₹24,999`, `₹14,999/month`), `DM "GROW"` CTAs, `akaaltech7@gmail.com`, and all 4 portfolio projects (`gurlalsohal.sbs`, `hungries-pearl.vercel.app`, `aurelia-house-lemon.vercel.app`, `forma-omega-bay.vercel.app`).

### B. Portfolio Visual Showcase (`portfolio/index.html`, `assets/subpages.css`)
- Added mobile project screenshots (`work-gurlal.jpg`, `work-hangries.jpg`, `work-aurelia.jpg`, `work-forma.jpg`) with explicit `width`/`height`, `loading="lazy"`, `decoding="async"`, and descriptive `alt` attributes inside `.work-shot` containers.

### C. Accessibility, Mobile Navigation & Consistency (`assets/subpages.css` + all 13 subpages)
- Added responsive mobile menu button (`.menu-btn`) and accessible full-screen drawer (`.mob-nav`) with `Escape`-key close and focus management to all 13 subpages (`about/`, `animated-reels-creation/`, `contact/`, `instagram-ads-management/`, `portfolio/`, `privacy/`, `refund/`, `terms/`, `website-design-amritsar/`, `website-design-india/`, `website-design-punjab/`, `website-development/`, `pay.html`).
- Added `<a class="skip" href="#main">Skip to main content</a>` and `id="main"` landmark on all 13 subpages.
- Added `aria-current="page"` on active primary navigation links.
- Added visible `<label for="...">` elements to the enquiry form in `contact/index.html`.
- Standardized the footer across all 14 HTML pages to include `Instagram @akaaltech7`, `akaaltech7@gmail.com`, `Home`, `Terms`, `Privacy`, and `Refund Policy`.

### D. Security & Headers (`vercel.json`)
- Retained the 4 permanent `301` redirects (`/instagram-ads`, `/instagram-ads/`, `/animated-reels`, `/animated-reels/`).
- Added global HTTP security headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()`.

---

## 2. Verification Results on `feat/premium-audit-upgrade`
- **HTML & SEO check:** `14/14` pages have `h1=1`, `canon=True`, `main=True`, `mobNav=True`, `policies=True`.
- **Internal links:** `0` broken internal `/route/` or `/assets/` links.
- **Sitemap:** `13` canonical URLs validated in `sitemap.xml`.
- **Secrets scan (`api/*.js`):** `0` hardcoded API keys or secrets.
