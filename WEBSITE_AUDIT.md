# Akaal Tech — Complete Website Audit (`WEBSITE_AUDIT.md`)

**Audited Site:** `https://www.akaaltech.sbs/`  
**Audit Branch:** `feat/premium-audit-upgrade` (branched from `main` without modifying production)  
**Date:** 22 December 2026

---

## 1. Existing Project Architecture

- **Hosting & Deployment:** Vercel static site + Node.js Serverless Functions (`api/*.js`), deployed from GitHub `satinderkahlon3-collab/akaal-tech` (`main`).
- **Routing & Redirects (`vercel.json`):** Static directory routing (`/route/index.html`) with 4 permanent redirects from `/instagram-ads` & `/instagram-ads/` → `/instagram-ads-management/` and `/animated-reels` & `/animated-reels/` → `/animated-reels-creation/`.
- **Pages (14 HTML files):**
  - Core: `/` (`index.html`), `/portfolio/`, `/about/`, `/contact/`, `/pay.html`
  - Services: `/website-development/`, `/instagram-ads-management/`, `/animated-reels-creation/`
  - Local SEO: `/website-design-amritsar/`, `/website-design-punjab/`, `/website-design-india/`
  - Legal/Policies: `/terms/`, `/privacy/`, `/refund/`
- **Backend APIs (`api/`):**
  - `api/contact.js` — Enquiry form handler (honeypot `website_url`, input sanitization, Resend email API via `RESEND_API_KEY`).
  - `api/create-order.js` — Razorpay order creation using server-side package pricing (`999900`, `2499900`, `1499900` paise) and `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`.
  - `api/verify-payment.js` — HMAC-SHA256 signature verification using `crypto.timingSafeEqual` and `RAZORPAY_KEY_SECRET`.
- **Styling & Assets:**
  - `index.html` uses inline critical CSS + GSAP 3.12.5 (`ScrollTrigger`) with `defer`.
  - All 13 subpages share `assets/subpages.css` (`#070B14` midnight background, `#35D5FF` electric cyan, `#315BFF` deep blue, `Space Grotesk` + `Inter` + `Noto Sans Gurmukhi`).
  - Media assets in `assets/`: `logo-hero.jpg` (100 KB), `og-image.jpg` (96 KB), `work-gurlal.jpg` (68 KB), `work-hangries.jpg` (68 KB), `work-aurelia.jpg` (35 KB), `work-forma.jpg` (42 KB), `apple-touch-icon.png` (50 KB), `favicon-96x96.png` (15 KB).

---

## 2. Audit Findings

| # | Problem Identified | Page / Component Affected | Severity | Recommended Solution |
|---|---|---|---|---|
| 1 | **Missing 5-service structure:** Only 3 services (`Websites`, `Instagram Ads`, `Animated Reels`) are presented; `AI Video Advertising`, `AI Automation`, `AI Agents`, and `Custom Digital Solutions` are not clearly structured on the homepage or subpages. | `index.html`, `/about/`, `/portfolio/`, service navigation | **High** | Restructure the Services section on `index.html` with **Website Design & Development** as the primary featured service, followed by **AI Video Advertising**, **AI Automation**, **AI Agents**, and **Custom Digital Solutions**, while preserving all existing pricing (`₹9,999`, `₹24,999`, `₹14,999/mo`) and `DM "GROW"` CTAs. |
| 2 | **No mobile navigation menu on subpages:** `.nav` in `assets/subpages.css` is hidden (`display: none`) below `860px`, with no mobile toggle button or drawer. Mobile users cannot access top navigation links on any subpage. | `assets/subpages.css` + all 13 subpages | **High** | Add a responsive mobile navigation toggle and accessible drawer to `assets/subpages.css` and all subpages (matching `index.html`'s mobile drawer). |
| 3 | **Missing skip-to-content link & `<main id="main">` target on subpages:** Keyboard and screen-reader users cannot skip the sticky header on subpages. | All 13 subpages (`about/`, `contact/`, `portfolio/`, `terms/`, `privacy/`, `refund/`, `pay.html`, service & location pages) | **Medium** | Add `<a class="skip" href="#main">Skip to main content</a>` and `id="main"` on `<main>` across every subpage, plus `.skip` focus styles in `assets/subpages.css`. |
| 4 | **Inconsistent footer policy links:** `/terms/`, `/privacy/`, and `/refund/` are linked on `index.html`, `contact/`, `pay.html`, and legal pages, but missing from the 8 service/location/about/portfolio subpages. | `/website-development/`, `/instagram-ads-management/`, `/animated-reels-creation/`, `/website-design-amritsar/`, `/website-design-punjab/`, `/website-design-india/`, `/portfolio/`, `/about/` | **Medium** | Standardize the footer across all subpages to include `Terms`, `Privacy`, and `Refund Policy` links alongside Instagram, email, and Home. |
| 5 | **Portfolio subpage lacks project screenshots:** `/portfolio/` displays text cards only, whereas `index.html` showcases real mobile screenshots (`work-gurlal.jpg`, `work-hangries.jpg`, `work-aurelia.jpg`, `work-forma.jpg`). | `/portfolio/index.html` | **Medium** | Add the 4 verified project screenshots with explicit `width`/`height`, `loading="lazy"`, `decoding="async"`, and descriptive `alt` attributes to `/portfolio/`. |
| 6 | **SEO title & meta description length optimization:** `privacy/` (27c title, 85c desc), `terms/` (29c title, 111c desc), and `refund/` (45c title, 102c desc) are too short; `website-design-india/` (66c title) and `animated-reels-creation/` (61c title) exceed 60c; `website-design-amritsar/` (165c desc) and `website-development/` (161c desc) exceed 160c. | `privacy/`, `terms/`, `refund/`, `website-design-india/`, `animated-reels-creation/`, `website-design-amritsar/`, `website-development/` | **Medium** | Tune titles to 45–60 characters and meta descriptions to 135–160 characters for clean SERP display without keyword stuffing. |
| 7 | **Missing HTTP security headers in `vercel.json`:** No `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, or `Permissions-Policy` headers configured. | `vercel.json` | **Medium** | Add a `headers` block in `vercel.json` applying `nosniff`, `SAMEORIGIN`, `strict-origin-when-cross-origin`, and `Permissions-Policy` across all routes. |
| 8 | **Missing `aria-current="page"` on active subpage nav links & `pay.html` canonical tag:** Active nav items are not highlighted for screen readers; `pay.html` lacks `<link rel="canonical">`. | Subpage `<nav>` + `pay.html` | **Low** | Add `aria-current="page"` to matching nav links on each subpage and add `<link rel="canonical" href="https://www.akaaltech.sbs/pay.html" />` (while keeping `noindex, follow`). |
| 9 | **Contact form lacks client-side validation feedback & explicit `<label>` elements:** Inputs in `contact/index.html` rely solely on `placeholder` + `aria-label` without visible `<label>` elements. | `contact/index.html` | **Low** | Add clean visible `<label>` elements paired via `for`/`id` for better form accessibility and usability. |
