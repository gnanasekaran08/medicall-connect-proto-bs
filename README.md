# Medicall — pure Bootstrap site

This folder is a **static HTML + Bootstrap 5 + vanilla JavaScript** version of the Medicall prototype. It does **not** use React, npm, or a build step for the pages themselves.

## What your team needs

- HTML, CSS, and basic JavaScript
- [Bootstrap 5](https://getbootstrap.com/docs/5.3/) (loaded from CDN in each page)
- Optional: any static file server to preview locally (some browsers restrict `file://` for small features)

## Run locally

From this directory:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

Or use VS Code “Live Server”, `npx serve`, etc.

## Structure

| Path | Purpose |
|------|---------|
| `index.html` | Home |
| `search.html` | Product / exhibitor search (reads `?q=`, `?category=`, `?expo=`) |
| `product.html?id=` | Product detail |
| `vendor.html?id=` | Exhibitor profile |
| `knowledge-hub.html`, `article.html` | Knowledge Hub |
| `about.html`, `faq.html`, `profile.html`, `compare.html` | Marketing & visitor tools |
| `exhibitor/*.html` | Exhibitor portal (static mock) |
| `assets/css/theme.css` | Brand colours + Montserrat |
| `assets/js/taxonomy.js` | Category tree (aligned with React `sampleData`) |
| `assets/js/data.js` | Products, vendors, articles (loads after `taxonomy.js`) |
| `assets/js/search.js` | Search filters, tabs, pagination — behaviour close to React `SearchResults` |
| `assets/js/layout.js` | Shared navbar + footer |
| `assets/js/*.js` | Page behaviour (search, compare, localStorage) |

## Relationship to the React app

The original Vite + React app remains in `src/` for reference. New front-end work intended for a non-React team should live under **`bootstrap-site/`**.

## Assets

Logo: `assets/img/medicall-logo.png` (copied from the React assets folder; replace if branding updates).
