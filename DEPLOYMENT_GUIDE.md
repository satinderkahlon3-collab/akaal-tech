# Akaal Tech — Deployment Guide (`DEPLOYMENT_GUIDE.md`)

**Production Domain:** `https://www.akaaltech.sbs/`  
**Hosting:** Vercel (`akaal-tech` project, linked to `satinderkahlon3-collab/akaal-tech`)  
**Current Development Branch:** `feat/premium-audit-upgrade`

---

## 1. Safety Status
- Production (`main` on GitHub and `https://www.akaaltech.sbs/` on Vercel) has **not** been modified during this audit & upgrade.
- All changes are isolated on the local `feat/premium-audit-upgrade` branch.

## 2. Required Vercel Environment Variables
Ensure these are set in **Vercel Dashboard → `akaal-tech` → Settings → Environment Variables** (never commit secrets to Git):
- `RAZORPAY_KEY_ID` — Razorpay Key ID
- `RAZORPAY_KEY_SECRET` — Razorpay Key Secret
- `RESEND_API_KEY` — Resend API key for `/api/contact` email delivery to `akaaltech7@gmail.com`
- `CONTACT_FROM_EMAIL` *(optional)* — Verified sender address in Resend (defaults to `Akaal Tech Website <onboarding@resend.dev>`)

## 3. Steps to Preview & Deploy After Approval
1. **Merge `feat/premium-audit-upgrade` → `main` locally** (only after user approval):
   ```powershell
   git checkout main
   git merge feat/premium-audit-upgrade
   ```
2. **Upload updated files to GitHub (`satinderkahlon3-collab/akaal-tech` `main`)**:
   - Updated files/folders: `index.html`, `pay.html`, `vercel.json`, `sitemap.xml`, `assets/subpages.css`, `about/`, `animated-reels-creation/`, `contact/`, `instagram-ads-management/`, `portfolio/`, `privacy/`, `refund/`, `terms/`, `website-design-amritsar/`, `website-design-india/`, `website-design-punjab/`, `website-development/`, plus the 5 markdown reports if desired.
3. **Deploy Vercel Preview first** (`target` omitted) and verify routes before promoting to production (`https://www.akaaltech.sbs/`).
4. **Post-deploy verification:**
   - Confirm `HTTP 200` on all 13 canonical pages + `/pay.html`, `sitemap.xml`, `robots.txt`, and `google*.html`.
   - Confirm `301`/`308` redirects on `/instagram-ads/` and `/animated-reels/`.
   - Submit `https://www.akaaltech.sbs/sitemap.xml` in Google Search Console.
