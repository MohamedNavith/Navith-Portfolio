# Mohamed Navith H. — Data Science Portfolio

Personal portfolio website of **Mohamed Navith H.** — Integrated M.Sc. Data Science student at Amrita Vishwa Vidyapeetham, Coimbatore, focused on applied machine learning, agentic AI, geospatial analytics, and blockchain forensics.

**Live Repository:** [github.com/MohamedNavith/Navith-Portfolio](https://github.com/MohamedNavith/Navith-Portfolio)

---

## Overview

A zero-build, static single-page portfolio engineered with semantic HTML, modular CSS, and vanilla JavaScript. All portfolio data—profile, projects, hackathon achievements, skills, and collaborators—is structured in a single data module so content updates require no build pipeline or backend.

### Sections & Features

* **Hero & Layout Modes**
  * Layered portrait (`navith-b612.webp`, pixel-exact lossless WebP) with independent pointer-depth and scroll-linked parallax planes (`js/hero.js`).
  * Ambient animated backdrop (contour lines, conic orbital rings, and light trails) that automatically pauses when scrolled out of view or when the tab is hidden.
  * Three layout modes controllable via URL query parameter or `data-look` attribute on `<html>`:
    * Default (`Midnight Racing`): dark navy canvas with coral/amber orbital accents and handwritten signature illustration.
    * `?look=studio`: minimal navy studio backdrop without orbital graphics or signature.
    * `?look=cover`: centered editorial cover composition.
* **Projects Index (`#work`)**
  * **16 curated projects** across 4 filterable categories (`All`, `AI & ML`, `Data & graphs`, `Apps & systems`), including **Field Shift** (NASA International Space Apps Challenge 2026 Global Nominee, Top 10%), **SAHYOG**, **Smith AI**, **Anumati Setu & Nidhi Kavach**, **Amazon ML Challenge 2026**, **Genesis'26 Portal & Ideathon Directory**, **GYAN — Amrita Innovation Repository**, **IIC Amrita Website** *(Under construction)*, **RICE**, **Stylix**, **Measure AR**, and **A Gaussian CRF for Feed-Forward 3-D Reconstruction**.
  * Smooth Web Animations API expand/collapse accordions (`<details>`), nested case-study disclosure, technology stack tags, and status badges (`Under construction`, `In progress`).
* **Hackathons & Achievements (`#hackathons`)**
  * Animated KPI counters (`IntersectionObserver` + eased count-up) for NASA Space Apps, Genesis '26, and Amazon ML Challenge metrics.
  * Responsive cropped event photography that opens full-resolution inside a native `<dialog>` lightbox modal (`#viewer`).
  * Expandable event cards linking directly back to corresponding projects (auto-resetting active project filters and scrolling smoothly below the fixed header).
* **About, Leadership & Skills (`#about`)**
  * Academic profile, NPTEL & Kerala Blockchain Academy certifications, Amrita IIC leadership roles, continuous horizontal skills ticker with Pause/Resume control, and structured skill groupings.
* **Team Kernels (`#team`) & Footer (`#contact`)**
  * Collaborator directory with 3D tilt-reactive photography, direct email contact, downloadable PDF résumé (`assets/Mohamed_Navith_H_Resume.pdf`), and expandable Thirukkural 619 quote in Tamil and English.

---

## Engineering & Performance Details

* **Progressive Enhancement & Offline Resilience:** All content hydration, project filtering, accordion animations, photo lightbox, navigation tracking, and scroll reveals work immediately with zero blocking on external CDNs. `GSAP`, `ScrollTrigger`, and `Lenis` load progressively in the background and seamlessly enhance scroll smoothing and custom cursor tracking when available.
* **Accessibility & Motion Safety:** Full `prefers-reduced-motion: reduce` support across CSS and JS, keyboard-accessible disclosure widgets, focus management on deep links and modal dialogs, explicit ARIA attributes, and high-contrast color pairings across both dark (`#080e1a`) and paper (`#f3efe5`) surfaces.
* **Self-Hosted Typography & Optimized Media:** All five OFL-licensed `.woff` fonts (`Anton`, `Space Grotesk`, `Inter`, `JetBrains Mono`, `Noto Sans Tamil`) are bundled locally alongside WebP photography and SVG graphics.

---

## Project Structure

```text
.
├── index.html                        # Main semantic document, SVG symbol sprite, and preloads
├── README.md                         # Project documentation and credits
├── .gitignore                        # Git ignore rules
├── .nojekyll                         # Bypass Jekyll processing on GitHub Pages
├── css/
│   └── style.css                     # Design tokens, responsive layouts, hero layers, and themes
├── js/
│   ├── data.js                       # Profile, projects, events, skills, and team data
│   ├── hero.js                       # Layered hero parallax, clock (IST), and intersection pause
│   └── main.js                       # DOM hydration, filters, accordions, modal, cursor, GSAP/Lenis
└── assets/
    ├── Mohamed_Navith_H_Resume.pdf   # Downloadable résumé
    ├── contours.svg                  # Hero and footer contour line artwork
    ├── grit.svg                      # Solar disc SVG noise texture
    ├── mark.svg                      # MN brand monogram & favicon
    ├── fonts/                        # Bundled .woff fonts and OFL license files
    └── img/                          # Lossless hero WebP & section/team WebP photography
```

---

## Run Locally

Start any static HTTP server from the repository root:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000/](http://localhost:8000/) (or append `?look=studio` / `?look=cover`). Opening `index.html` directly in a browser also works.

---

## Customize Content

* **Profile, Projects, Events, Skills & Team:** Edit `js/data.js`. Keep project `id` strings unique, match event `project` keys to project IDs, and ensure new project IDs are included in `categories` inside `js/main.js`.
* **Hero Copy, Stats & Footer:** Update `index.html` directly (keep both visible counter text and `data-count` attributes synchronized).
* **Résumé:** Replace `assets/Mohamed_Navith_H_Resume.pdf` (or update its `href` in `index.html`).
* **Styling & Tokens:** Edit CSS custom properties and layout rules in `css/style.css`.

---

## Deploy to GitHub Pages

1. Ensure `index.html` and `.nojekyll` reside at the root of the `main` branch.
2. In your repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Once published, verify the résumé download, project links, and photo viewer modal on the live Pages URL.

---

## Credits

* **Built by:** GPT Astra 6.3
* **Tested with:** Gemini 4 Hydrogen
* **Typography:** Open Font License (OFL) fonts bundled in `assets/fonts/` (`Anton`, `Space Grotesk`, `Inter`, `JetBrains Mono`, `Noto Sans Tamil`).
