# Akaal Tech — Technical SEO Checklist (`SEO_CHECKLIST.md`)

**Target Domain:** `https://www.akaaltech.sbs/`  
**Date:** 22 December 2026

| Check | Status | Notes |
|---|---|---|
| Unique `<title>` per page (40–58 chars on all 13 public pages) | **Pass** | Tuned `terms/`, `privacy/`, `refund/`, `website-design-india/`, `animated-reels-creation/`, `website-design-amritsar/`, `website-development/`. |
| Unique `<meta name="description">` per page (143–160 chars on all 13 public pages) | **Pass** | Natural, non-stuffed descriptions covering services and Amritsar/Punjab/India intent. |
| Single `<h1>` per page & logical `H2 → H3` hierarchy | **Pass** | Verified `h1=1` on all 14 HTML files. |
| Self-referencing `<link rel="canonical">` on every page | **Pass** | Verified `canon=True` on all 14 HTML files (`pay.html` set to `noindex, follow`). |
| `robots.txt` valid and points to sitemap | **Pass** | `Allow: /` and `Sitemap: https://www.akaaltech.sbs/sitemap.xml`. |
| `sitemap.xml` valid XML with all canonical public URLs | **Pass** | `13` canonical URLs (core, services, Amritsar/Punjab/India, legal pages). |
| Open Graph (`og:`) & Twitter Card metadata | **Pass** | Present on all 13 public pages with `og-image.jpg`. |
| JSON-LD Structured Data | **Pass** | `ProfessionalService`, `Organization`, `WebSite`, `Service`, `FAQPage`, and `BreadcrumbList` using genuine business data only. |
| Descriptive `alt` text on all images | **Pass** | Verified on `index.html` and `portfolio/index.html`. |
| Permanent `301` redirects for legacy service slugs | **Pass** | `/instagram-ads/` → `/instagram-ads-management/`, `/animated-reels/` → `/animated-reels-creation/` in `vercel.json`. |
| Google Search Console verification files preserved | **Pass** | `google9b2a8d6df4261863.html` and `googleddfe034b4954ea4e.html` untouched. |
| Manual Search Console Submission | **Pending (User)** | Submit `https://www.akaaltech.sbs/sitemap.xml` in Google Search Console after deploying `feat/premium-audit-upgrade`. |
