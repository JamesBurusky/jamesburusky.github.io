# Mwenda Jaymoh — Portfolio

A single-page portfolio for a Data Science / GIS / GeoAI / Software Engineering profile — built to deploy straight to **GitHub Pages with zero build step**.

Design concept: the whole page is framed like a **topographic map sheet** — a margin ruler, coordinate readouts, and generative contour-line dividers — because that's literally the subject's discipline (GIS), not a decorative theme.

## Stack

Plain **HTML / CSS / vanilla JS**. No React, no bundler, no `node_modules`. This was a deliberate choice for simplicity and zero-friction deployment — everything renders by opening `index.html`, and GitHub Pages serves it with no build step.

If you outgrow this later and want the original React + TypeScript + Vite + Framer Motion stack from your brief, this HTML/CSS structure maps cleanly onto components (nav, hero, skill-card, project-card, timeline, etc.) — happy to help port it.

## File structure

```
├── index.html          # all sections/content
├── css/style.css        # design tokens + all styling
├── js/script.js         # nav, theme toggle, reveals, filters, contour graphics
├── assets/
│   └── resume-placeholder.txt   # replace with resume.pdf
├── robots.txt
├── sitemap.xml
└── README.md
```

## Customize before publishing

1. **Replace placeholders**: search the codebase for `mwendajaymoh`, `hello@mwendajaymoh.dev`, and `Placeholder` — swap in your real GitHub username, email, employers, and school names.
2. **Résumé**: drop your PDF at `assets/resume.pdf` and update the `href` in the hero's download button in `index.html`.
3. **Contact form**: the form posts to Formspree. Create a free form at [formspree.io](https://formspree.io) and replace `your-form-id` in the `<form action="...">` attribute.
4. **GitHub stats**: the "GitHub, in real time" section uses public image APIs (`github-readme-stats`, `ghchart.rshah.org`) keyed to your username — no token needed, just replace the username in the `src` URLs.
5. **OG image**: add a real `assets/og-cover.png` (1200×630) for link previews, referenced in the `<meta property="og:image">` tag.
6. **Domain**: update the `og:url` meta tag and `sitemap.xml` if you use a custom domain.

## Deploy to GitHub Pages

1. Push this folder to a repository (e.g. `mwendajaymoh.github.io` for a user site, or any repo name for a project site).
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`. Save.
4. Your site is live at `https://<username>.github.io/` (user site) or `https://<username>.github.io/<repo>/` (project site) within a minute or two.

No CI, no build pipeline required — this is intentional so the whole thing stays "simple" to maintain and extend.

## Notes on accessibility & performance

- Semantic landmarks (`nav`, `header`, `section`, `footer`), visible focus via default outlines, and `prefers-reduced-motion` is respected (all animation is disabled for users who request it).
- Fonts load from Google Fonts with `display=swap`; GitHub stat images use `loading="lazy"`.
- Everything is responsive from ultra-wide down to small mobile; the margin ruler and cursor coordinate badge are desktop-only flourishes that quietly disappear on touch devices.
