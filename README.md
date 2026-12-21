# Akaal Tech — Landing Page

Static landing page for **Akaal Tech** (`@akaaltech7`) showcasing websites, Meta/Google ads, and animated reels for local businesses and portfolios.

## Structure

- `index.html` — Single-page site (HTML, CSS, inline JS, JSON-LD `@graph` schema)
- `assets/` — Optimized hero logo, social preview card (`1200×630`), favicons, and framed mobile screenshots of live client projects
- `robots.txt` — Search crawler rules (uncomment `Sitemap:` after connecting a custom domain)
- `sitemap.xml` — XML sitemap template (replace `https://YOUR-DOMAIN/` with your live URL)

## Before Going Live

Replace `YOUR-DOMAIN` with your deployed domain in:

1. `index.html` — uncomment `<link rel="canonical">`, `<meta property="og:url">`, prefix `og:image` / `twitter:image` with `https://YOUR-DOMAIN/`, and add `"url"`, `"image"`, and `"logo"` to the JSON-LD schema
2. `sitemap.xml` — update `<loc>`
3. `robots.txt` — uncomment and update `Sitemap:`
