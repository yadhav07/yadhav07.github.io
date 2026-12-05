# Yadhav Vengadesh — Portfolio

Personal portfolio for **Yadhav Vengadesh T**, a computer science undergraduate and full-stack developer from Erode, Tamil Nadu.

Live at **[yadhavvengadesht.me](https://yadhavvengadesht.me)**.

## Overview

An editorial, dark-themed single-page portfolio built with plain HTML, CSS and JavaScript — no build step, no framework, no trackers. It covers selected projects, services, the tools I work with, a short about section and contact details, with full case studies in an accessible modal.

Design cues: large display typography, numbered sections, HUD-style frames, mono labels and a restrained acid-lime accent. Type is set in self-hosted **Satoshi** and **JetBrains Mono**.

## Stack

- Semantic HTML5
- Hand-written CSS (custom properties, grid, container-free responsive layouts, reduced-motion support)
- Vanilla JavaScript (case-study modal, fullscreen menu, scroll reveal, scroll progress, custom cursor, clipboard, focus management)
- Static assets only — deploys directly to GitHub Pages

## Structure

```
.
├── index.html                 # single-page portfolio
├── 404.html                   # custom not-found page
├── css/style.css              # all styling
├── js/main.js                 # all behaviour + case-study content
├── assets/
│   ├── fonts/                 # Satoshi + JetBrains Mono (woff2)
│   ├── work/                  # hand-made SVG project posters
│   ├── favicon.svg
│   ├── favicon-96.png
│   ├── favicon-192.png
│   ├── favicon-512.png
│   ├── apple-touch-icon.png
│   ├── og-image.png
│   └── Yadhav_Vengadesh_CV.pdf
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── CNAME                      # yadhavvengadesht.me
└── .nojekyll                  # serve files as-is on GitHub Pages
```

## Run locally

There is no build step. Serve the folder with any static server:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

The site is published from the `main` branch of `yadhav07/yadhav07.github.io` via GitHub Pages, with the custom domain `yadhavvengadesht.me` configured through the `CNAME` file and DNS A records pointing at GitHub Pages.

```powershell
git add -A
git commit -m "Update portfolio"
git push origin main
```

## Content

Project write-ups in `js/main.js` are grounded in work from the GitHub profile [@yadhav07](https://github.com/yadhav07). Project posters are original SVGs drawn for this site.

## Contact

- Email: [yadhavvengadeshthirumalai@gmail.com](mailto:yadhavvengadeshthirumalai@gmail.com)
- GitHub: [@yadhav07](https://github.com/yadhav07)
- LinkedIn: [in/yadhavvengadesh](https://www.linkedin.com/in/yadhavvengadesh)

## Credits

- Typefaces: [Satoshi](https://www.fontshare.com/fonts/satoshi) by Indian Type Foundry (Fontshare) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/).
- Everything else designed and built by Yadhav Vengadesh.
