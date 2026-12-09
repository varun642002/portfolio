# Varun S — Portfolio

Premium personal portfolio: business analyst, product builder, entrepreneur. IGNYT, Ponnar Sankar ERP, Claude Code toolkit, IGNYT Coach, Nova, analytics work, experience, achievements, education and certifications.

Live: https://varun642002.github.io/portfolio/

Plain HTML, CSS and JavaScript, no build step. GSAP, ScrollTrigger and Lenis load from CDNs; Three.js (hero background) loads lazily and the hero falls back to a static background without WebGL or with reduced motion.

## Where to edit
- `index.html` — page content and sections
- `assets/data/projects.js` — case studies (5 flagship projects), gallery categories and **project statuses**. Statuses for MoneyVault, AuraVault and Retail Sales were not independently verifiable; confirm or change them.
- `assets/css/premium.css`, `assets/js/premium.js` — nav, 3D hero, case-study modal, gallery filter, contact form

## Contact form
No backend: the form validates and opens a prefilled email (`mailto:`).

## Run locally
`python -m http.server 5190` then open http://localhost:5190/
