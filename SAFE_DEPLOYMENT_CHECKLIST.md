# Akaal Tech — Safe Deployment Checklist (`SAFE_DEPLOYMENT_CHECKLIST.md`)

**Branch Under Review:** `feat/premium-audit-upgrade` (`d59319c`)  
**Production Branch / Domain:** `main` / `https://www.akaaltech.sbs/` (**untouched**)  
**Date:** 22 December 2026

---

## 1. Pre-Deployment Gate Summary (`PASS` / `FAIL` / `NOT TESTED`)

| # | Check | Status | Evidence |
|---|---|---|---|
| 1 | **Git working tree clean** | **FAIL** | `git status -sb` on `feat/premium-audit-upgrade` shows 2 unstaged files (`M contact/index.html`, `M portfolio/index.html`, 2 lines changed each). Commit or restore those before pushing the branch. |
| 2 | **All changes identified on `feat/premium-audit-upgrade`** | **PASS** | `git log -n 4 --oneline` shows `d59319c` (`FINAL_PRE_DEPLOYMENT_REVIEW.md`) and `e5f3a8b` (21 files changed, `653+` / `129-`: `index.html`, `pay.html`, `vercel.json`, `assets/subpages.css`, 12 subpage directories, and 5 markdown reports). |
| 3 | **`feat/premium-audit-upgrade` pushed to GitHub** | **FAIL** | `https://api.github.com/repos/satinderkahlon3-collab/akaal-tech/branches` lists only `main` (`b88da4f`). `feat/premium-audit-upgrade` does not exist on GitHub yet. |
| 4 | **Preview & Production env vars separately configured** | **FAIL** | `filter_project_envs` on `prj_lNp12piKXCRQFvv5GCN1B9Gte1UB` shows `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RESEND_API_KEY` are scoped to `["production"]` **only** — no `["preview"]` environment variables exist yet. |
| 5 | **API backward compatibility (`/api/contact`, `/api/create-order`, `/api/verify-payment`)** | **PASS (Code) / NOT TESTED (Runtime on Preview)** | `git diff main..feat/premium-audit-upgrade -- api/` returned **0 changes** to `api/*.js`. `contact/index.html` preserves `action="/api/contact"`, field names (`name`, `business`, `phone`, `service`, `message`, `website_url`), and `pay.html` preserves `/api/create-order` and `/api/verify-payment`. Live runtime submission with Resend/Razorpay test keys on `feat/premium-audit-upgrade` is **NOT TESTED** until Preview env vars are added. |
| 6 | **Preview cannot be indexed by Google** | **PASS** | Previously verified via `web_fetch_vercel_url` on Preview (`dpl_5NCBbKTvxneZgdR5v51y4NJe3fTL`): Vercel automatically serves `x-robots-tag: noindex` on Preview URLs, and unauthenticated requests hit Vercel Authentication (`302` / `401`). |
| 7 | **Static HTML, SEO, Redirects & Security Headers** | **PASS** | `14/14` HTML pages have `h1=1`, canonical tags, `0` broken internal links, `13` valid JSON-LD blocks, `13` URLs in `sitemap.xml`, `robots.txt` valid, `4` redirects + `1` security header rule in `vercel.json`, `0` hardcoded secrets. |
| 8 | **End-to-end Preview form email & Razorpay test payment** | **NOT TESTED** | Blocked until `feat/premium-audit-upgrade` is pushed to GitHub, Preview env vars are added, and a Preview deployment is created. |

---

## 2. How to Push `feat/premium-audit-upgrade` Without Touching `main`

1. First commit or discard the 2 unstaged files (`contact/index.html`, `portfolio/index.html`):
   ```powershell
   git add contact/index.html portfolio/index.html
   git commit -m "chore: sync working tree on feat/premium-audit-upgrade"
   ```
2. Push **only** the feature branch (never `main`) — or if pushing via GitHub web UI, create branch `feat/premium-audit-upgrade` from `main` on GitHub first and upload the changed files to that branch:
   ```powershell
   git push -u origin feat/premium-audit-upgrade
   ```

---

## 3. Configure Separate Preview Environment Variables (Before Testing Preview)

In **Vercel Dashboard → `akaal-tech` → Settings → Environment Variables**:
- **Keep existing Production variables untouched** (existing live Razorpay credentials + `RESEND_API_KEY` scoped to **Production**).
- Add **Preview-only** variables (check **Preview** only — uncheck Production and Development):
  - `RAZORPAY_KEY_ID`: your Razorpay **Test** Key ID (`rzp_test_...`)
  - `RAZORPAY_KEY_SECRET`: your Razorpay **Test** Key Secret
  - `RESEND_API_KEY`: your Resend API key (or a test-scoped Resend key)
  - `CONTACT_FROM_EMAIL` *(optional)*: verified Resend sender

*(Never paste secret values into Git, HTML, JS, or markdown files.)*

---

## 4. Create a Vercel Preview Deployment from `feat/premium-audit-upgrade`

Once `feat/premium-audit-upgrade` is on GitHub:
- Vercel will automatically create a Preview deployment for the branch (or trigger via `create_deployment` with `gitSource.ref: "feat/premium-audit-upgrade"` and `target` omitted so it deploys as **Preview**, never Production).
- Confirm the deployment shows `target: null` (Preview) and **not** `www.akaaltech.sbs`.

---

## 5. Preview Testing Procedure (Required Before Production Approval)

1. **Pages & Navigation (Desktop + Mobile):**
   - Open the Preview URL in your Vercel-authenticated browser.
   - Test `/`, `/website-development/`, `/instagram-ads-management/`, `/animated-reels-creation/`, `/website-design-amritsar/`, `/website-design-punjab/`, `/website-design-india/`, `/portfolio/`, `/about/`, `/contact/`, `/terms/`, `/privacy/`, `/refund/`, `/pay.html`.
   - Confirm the mobile drawer (`.menu-btn` / `.mob-nav`) opens, closes with `×` and `Escape`, and all 4 portfolio links open the live client sites.
2. **Contact Form & Resend Email Delivery (`/contact/`):**
   - Submit a test enquiry with Name, Business, WhatsApp/Phone, Service, and Message.
   - Confirm redirect to `/contact/?sent=1` with the green confirmation banner.
   - Confirm the email arrives at `akaaltech7@gmail.com` with the submitted details.
3. **Razorpay Test Checkout & Signature Verification (`/pay.html`):**
   - Click a package (`Starter ₹9,999`, `Growth ₹24,999`, or `Monthly ₹14,999`).
   - Confirm Razorpay Checkout opens in **Test Mode** (using `rzp_test_...`).
   - Complete a test payment using Razorpay's test UPI/card, and confirm `/api/verify-payment` returns `"Payment successful. Thank you! Payment ID: pay_..."`.
4. **Legacy Redirects:**
   - Visit `<preview-url>/instagram-ads/` → redirects (`301`/`308`) to `/instagram-ads-management/`.
   - Visit `<preview-url>/animated-reels/` → redirects (`301`/`308`) to `/animated-reels-creation/`.
5. **Security Headers & Indexing Protection:**
   - Inspect response headers in DevTools Network tab: confirm `x-content-type-options: nosniff`, `x-frame-options: SAMEORIGIN`, `referrer-policy: strict-origin-when-cross-origin`, `permissions-policy`, and `x-robots-tag: noindex` on Preview.
6. **Canonical Tags, `robots.txt`, and `sitemap.xml`:**
   - Confirm canonicals point to `https://www.akaaltech.sbs/...`, `<preview-url>/robots.txt` is readable, and `<preview-url>/sitemap.xml` lists all `13` canonical URLs.

---

## 6. Rollback Procedure (Last Known-Good Production Deployment)

If anything goes wrong after a future production deployment:
- **Last Known-Good Production Deployment:**
  - **Deployment ID:** `dpl_BkYB8KPu2afPX5SxJP3pF5oyrLNC`
  - **URL:** `https://akaal-tech-4ngpenamw-akaal-tech.vercel.app`
  - **Commit:** `b88da4f2c973d2142963369a9a8e98b00aa7ff28` (`main`)
  - **Status:** `READY` (`isRollbackCandidate: true`)
- **How to Roll Back Immediately:**
  1. In **Vercel Dashboard → `akaal-tech` → Deployments**, open `dpl_BkYB8KPu2afPX5SxJP3pF5oyrLNC` → click **⋯ → Instant Rollback** (or **Promote to Production**).
  2. Or via Vercel MCP: call `request_rollback` targeting `dpl_BkYB8KPu2afPX5SxJP3pF5oyrLNC` on project `prj_lNp12piKXCRQFvv5GCN1B9Gte1UB` (`team_Dig5GyJuRpXwigLf5Kik2U6p`).

---

## 7. Final Production Approval Checklist (Owner Sign-Off Required)

- [ ] Git working tree clean and `feat/premium-audit-upgrade` pushed to GitHub
- [ ] Preview environment variables (`rzp_test_...` + `RESEND_API_KEY`) configured separately from Production
- [ ] All 14 pages & mobile navigation verified on Vercel Preview URL
- [ ] Contact form test email received at `akaaltech7@gmail.com` via Resend
- [ ] Razorpay Test Mode checkout + `/api/verify-payment` signature check passed on Preview
- [ ] Legacy redirects & security headers verified on Preview
- [ ] **Explicit Owner Approval:** *"Approved — merge to `main` and deploy to `https://www.akaaltech.sbs/`"*
