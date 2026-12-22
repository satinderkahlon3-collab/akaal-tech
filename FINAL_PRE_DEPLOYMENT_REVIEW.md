# Akaal Tech — Final Pre-Deployment Review (`FINAL_PRE_DEPLOYMENT_REVIEW.md`)

**Branch Reviewed:** `feat/premium-audit-upgrade` vs `main`  
**Live Production Site:** `https://www.akaaltech.sbs/` (untouched during review)  
**Date:** 22 December 2026

---

## 1. Branch Diff Summary (`git diff --stat main..feat/premium-audit-upgrade`)
- **21 files changed**, `653 insertions(+)`, `129 deletions(-)`
- **5 new reports:** `WEBSITE_AUDIT.md`, `WEBSITE_UPGRADE_REPORT.md`, `SEO_CHECKLIST.md`, `PERFORMANCE_REPORT.md`, `DEPLOYMENT_GUIDE.md`
- **Core & CSS:** `index.html`, `pay.html`, `vercel.json`, `assets/subpages.css`
- **12 subpage directories updated:** `about/`, `animated-reels-creation/`, `contact/`, `instagram-ads-management/`, `portfolio/`, `privacy/`, `refund/`, `terms/`, `website-design-amritsar/`, `website-design-india/`, `website-design-punjab/`, `website-development/`

---

## 2. Hosting Compatibility: Vercel vs. Hostinger (`.htaccess`)
- **Current live hosting:** `https://www.akaaltech.sbs/` is currently hosted on **Vercel**, where `vercel.json` handles the `4` permanent redirects (`/instagram-ads`, `/instagram-ads/`, `/animated-reels`, `/animated-reels/`) and the `4` global HTTP security headers, and `/api/*.js` runs as Vercel Node.js Serverless Functions.
- **Hostinger compatibility:** Apache/LiteSpeed on Hostinger **ignores `vercel.json`** and **does not execute Vercel `/api/*.js` serverless functions**. There is currently **no `.htaccess` file** in the repository.
- **Required `.htaccess` if deploying to Hostinger (`public_html`):**
  ```apache
  RewriteEngine On
  RewriteRule ^instagram-ads/?$ /instagram-ads-management/ [R=301,L]
  RewriteRule ^animated-reels/?$ /animated-reels-creation/ [R=301,L]

  <IfModule mod_headers.c>
    Header always set X-Content-Type-Options "nosniff"
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  </IfModule>
  ```
  *(In addition, Hostinger requires PHP endpoints `/api/*.php` instead of `/api/*.js`, and updating `/contact/` and `pay.html` form/fetch targets back to `.php` if migrating off Vercel.)*

---

## 3. Comprehensive Verification Results

| Area | Check Result | Details |
|---|---|---|
| **14 HTML Pages** | **Pass** | All 14 pages (`index.html`, `pay.html`, and 12 subpage directories) have `h1=1`, `<main>`, `<nav>`, `<footer>`, mobile navigation drawer, and standardized policy links (`Terms`, `Privacy`, `Refund Policy`). |
| **13 Sitemap URLs** | **Pass** | `sitemap.xml` parses as valid XML with `13` canonical URLs; `robots.txt` allows crawling and points to `https://www.akaaltech.sbs/sitemap.xml`. |
| **Canonicals & Robots** | **Pass** | `13/13` public pages have self-referencing canonicals + `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`. `pay.html` has canonical + `noindex, follow`. |
| **Structured Data (JSON-LD)** | **Pass** | `13` JSON-LD blocks across the 13 public pages parsed with `0` JSON syntax errors. |
| **Portfolio Links & Images** | **Pass** | All 4 URLs (`gurlalsohal.sbs`, `hungries-pearl.vercel.app`, `aurelia-house-lemon.vercel.app`, `forma-omega-bay.vercel.app`) verified in both `index.html` and `portfolio/index.html`. All `9` `<img>` tags (`5` in `index.html`, `4` in `portfolio/index.html`) have `alt`, `width`, and `height` (`missingAlt=0`, `missingDim=0`). |
| **Contact Form & Links** | **Pass** | `contact/index.html` posts to `/api/contact`, includes honeypot `website_url` and `5` `<label for>` elements. Note: `0` `wa.me` links exist because contact is routed via Instagram DM (`@akaaltech7`), email (`akaaltech7@gmail.com`), and the enquiry form. |
| **Broken Internal Links** | **Pass** | `0` broken internal `/route/` or `/assets/` links across all 14 HTML files. |
| **Security Headers & Secrets** | **Pass** | `vercel.json` configures `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. `0` hardcoded secrets in `api/*.js`. |
| **Production Build** | **N/A (Static + Serverless)** | `package.json` does not exist; site uses pure static HTML/CSS/JS + Vercel Node.js functions (no build step required). |
| **Lighthouse CLI (Mobile & Desktop)** | **Not Run (Unavailable)** | `node`, `npm`, `npx`, `lighthouse`, `chrome`, and `msedge` are not installed in this environment's PATH, so automated Lighthouse scores could not be generated locally. |

---

## 4. Remaining Issues by Priority

- **Critical:** None.
- **High:** None.
- **Medium:**
  1. **No `.htaccess` in repo for Hostinger:** If you ever deploy to Hostinger instead of Vercel, add the `.htaccess` rules above and use PHP API endpoints (currently live on Vercel, so not blocking Vercel deployment).
  2. **Lighthouse Mobile & Desktop scores not measured locally:** Run Chrome DevTools Lighthouse or PageSpeed Insights (`https://pagespeed.web.dev/`) on the Vercel Preview URL after pushing `feat/premium-audit-upgrade` to record actual scores.
- **Low:**
  1. **Image format:** Images in `assets/` are optimized JPEGs (`35–100 KB`) rather than WebP/AVIF (`cwebp` is not installed locally).
  2. **Direct WhatsApp (`wa.me`) link:** Enquiries use Instagram DM (`@akaaltech7`), `mailto:akaaltech7@gmail.com`, and the `/contact/` form (`wa_me_links=0`), which is intentional unless you want to publish a phone number.
  3. **Google Search Console:** Submit `https://www.akaaltech.sbs/sitemap.xml` manually after production deployment.

---

## 5. Safety Confirmation
- `main` branch: **unchanged**
- GitHub `main` & Vercel production (`https://www.akaaltech.sbs/`): **unchanged**
- Hostinger: **untouched**
- Backup branch `backup-pre-seo-v4`: **preserved**

Ready for your approval before merging `feat/premium-audit-upgrade` or deploying.
