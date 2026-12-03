# BAIHS Website (static)
Plain HTML, CSS, and JavaScript. No backend, no build step.

## Test locally
Run `python -m http.server 8000` in this folder, then open http://localhost:8000. (JSON loads need a server, not a double-click.)

## Deploy on GitHub Pages (free)
1. Create a GitHub account and a new public repository, for example `baihs`.
2. Upload every file in this folder to the repository root.
3. Go to Settings > Pages, choose Branch `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://<username>.github.io/<repository>/`. A repository named `<username>.github.io` gives `https://<username>.github.io/`. Check that the name you want is free by trying to create it; do not assume.

## Cloudflare Pages or Netlify
Connect the same repository, leave the build command empty, set the output directory to `/`. You get `*.pages.dev` or `*.netlify.app`; the name must be available when you register it.

## Which host?
GitHub Pages: simplest and most familiar for staff. Cloudflare Pages: fast with no site-bandwidth cap. Netlify: easy dashboard, but free-plan usage limits apply. For a school, start with GitHub Pages.

## Update content
- News: edit `data/announcements.json` (title, date, category, summary). Copy an existing entry, keep the commas.
- Gallery: put a compressed image in `assets/images/gallery/`, then add an entry in `data/gallery.json` with a clear `alt` text. Post identifiable learner photos only with consent.
- Documents: add PDFs to `assets/documents/` and link them in `downloads.html`.
- Logo: replace `assets/images/logo/logo-placeholder.svg` only with the official logo, with permission.
- Replace every "placeholder" note with verified information.

## Privacy
Do not publish grades, records, or private contact details (RA 10173).
