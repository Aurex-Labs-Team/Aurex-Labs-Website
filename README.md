# AUREX LABS — Christmas Website Beta (v0.1.0, Embedded SVG Edition)

Special Christmas-themed public beta release of the official **AUREX LABS** website.
All 17 SVG icons and illustrations are embedded directly inside the HTML files as Base64 data URIs (`data:image/svg+xml;base64,...`), so **no `assets/` folder is required** — ideal for uploading flat files from mobile to GitHub Pages or opening offline.

- **Version:** Beta v0.1.0 (Embedded SVG Edition)
- **Release Date:** December 25, 2026
- **Stack:** Pure HTML5, CSS3, Vanilla JavaScript, and embedded Base64 SVG assets (zero frameworks, zero build tools, zero external folders)

## File Structure (8 Files Only)

```text
Aurex-Labs-Website-Embedded/
├── index.html      (Home + 3-phase Christmas welcome overlay)
├── about.html      (About Us)
├── projects.html   (Projects — Cooking Game 35%)
├── news.html       (News — Development Update)
├── contact.html    (Contact — Copy email & Instagram)
├── style.css
├── script.js
└── README.md
```

## Updating Your Existing GitHub Repository

1. **Delete** the old `assets/` folder (or any loose `.svg` files) from your repository if present.
2. **Upload** all 8 files from inside this folder directly to the **root** of your repository, replacing the old `.html` files.
3. Wait 1–3 minutes for GitHub Pages to redeploy, then hard-refresh your browser.

---

&copy; 2026 AUREX LABS — Christmas Website Beta v0.1.0
