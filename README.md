# Kunal Bhat

A small personal website on layered digital paper: a cover page with my name and a line about what I do.

## Tech Stack
Plain static HTML, CSS, and vanilla JavaScript — no framework, no build step. Type is Figtree from Google Fonts.

- `index.html` — all of the content
- `styles.css` — the paper ground and frosted-glass panes, the entrance, type, and card-stock controls; always light, whatever the system setting
- `paper.js` — starts the entrance once fonts load, the footer year, a gentle parallax between the panes, and the name thickening near the cursor (mouse/trackpad only, off with reduced motion)

`blocks.js`, `theme.js` and `vendor/matter.min.js` belong to the previous toy-blocks homepage and are no longer loaded.

## Local Development
Serve the directory with any static file server, e.g.:
```bash
python3 -m http.server 4173
```

## Deploy
Push to `main` — Vercel serves this as a static site with zero build configuration.
