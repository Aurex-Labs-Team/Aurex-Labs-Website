# AUREX LABS — Christmas Website Beta (v0.1.0)

Special Christmas-themed public beta release of the official **AUREX LABS** website.

- **Version:** Beta v0.1.0
- **Release Date:** December 25, 2026
- **Stack:** Pure HTML5, CSS3, Vanilla JavaScript, and custom local SVG assets (zero frameworks, zero build tools, zero backend)

## Public Pages

This release includes **five** public pages:

1. `index.html` — Home (includes the once-per-session 3-phase Christmas loading & welcome overlay)
2. `about.html` — About Us (studio identity, vision, mission, and confirmed team)
3. `projects.html` — Projects (AUREX LABS Cooking Game — 35% development progress)
4. `news.html` — News (Cooking Game Development Update)
5. `contact.html` — Contact (official email with copy-to-clipboard fallback and Instagram link)

## File Structure

```text
Aurex-Labs-Website/
├── index.html
├── about.html
├── projects.html
├── news.html
├── contact.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── images/
    │   ├── christmas-tree.svg
    │   ├── santa-sleigh.svg
    │   ├── elf.svg
    │   ├── gift-box.svg
    │   ├── gift-box-green.svg
    │   ├── gift-box-cream.svg
    │   ├── stars.svg
    │   ├── light-garland.svg
    │   ├── pine-sprig.svg
    │   └── cooking-emblem.svg
    └── icons/
        ├── logo.svg
        ├── instagram.svg
        ├── email.svg
        ├── arrow-right.svg
        ├── copy.svg
        ├── check.svg
        └── external.svg
```

## Deploying to GitHub Pages

All links, stylesheets, scripts, and assets use **relative paths** (`./...`), so the site works cleanly both at a root domain and inside a repository subdirectory.

1. Upload the contents of `Aurex-Labs-Website/` directly to the root of your GitHub repository (ensuring `index.html` sits at the repository root).
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select your default branch (for example `main`) and folder `/ (root)`, then click **Save**.
5. Once GitHub Pages finishes publishing, open the provided URL.

## Accessibility & Performance Highlights

- Semantic HTML5 structure, skip-to-content link, visible focus states, and ARIA attributes on navigation, progress bars, mobile drawer, and clipboard announcements.
- Full `prefers-reduced-motion` support: animations, parallax, Santa flights, and continuous snowfall gracefully calm down or pause.
- Automatic pause on snowfall and Santa cameos when the tab is hidden (`visibilitychange`).
- No external network dependencies required — opens and renders cleanly offline.
- `sessionStorage` ensures the Christmas welcome screen appears once per session (with a `<noscript>` fallback and hard loading timeout so visitors are never blocked).

---

&copy; 2026 AUREX LABS — Christmas Website Beta v0.1.0
