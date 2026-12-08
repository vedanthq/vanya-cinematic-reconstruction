# Technology Stack

**Analysis Date:** 2026-12-08

## Overview

This workspace is a self-contained, zero-dependency static website prototype (`index.html`, `styles.css`, `journey.js`, `assets/`). Per `README.md`, it is a newly reconstructed static approximation of *Vanya — The Living Trade Journey*, rather than the full Next.js multi-page application specified in `CONTEXT.md`.

## Languages & Markup

| Technology | File(s) | Details |
| :--- | :--- | :--- |
| **HTML5** | `index.html` | Single-page semantic document (`lang="en"`, inline `lang="hi"` tagline span); 16 lines, 6,401 bytes |
| **CSS3** | `styles.css` | Compact single-line stylesheet; 6,158 bytes |
| **JavaScript (ES6+)** | `journey.js` | Plain vanilla JS wrapped in an IIFE, loaded with `defer`; 24 lines, 3,126 bytes |
| **Inline SVG** | `index.html` | Brand arch-and-seed logo (`30x36` viewBox) and animated `#signature` stroke path (`180x60` viewBox) |
| **Markdown** | `README.md`, `CONTEXT.md` | Project documentation and original business/architecture specification |

## Runtime & Browser APIs

The site executes directly in any modern web browser with no compilation or polyfills.

### CSS Features (`styles.css`)
- **Layout & Sizing:** CSS Custom Properties (`--ink`, `--paper`, `--ochre`, `--clay`, `--charcoal`), Flexbox, CSS Grid (`repeat(3, 1fr)`, `repeat(2, 1fr)`), `clamp()`, `100svh`, `position: sticky`, `aspect-ratio: 1`
- **Visual Compositing:** `isolation: isolate`, `will-change: opacity`, `drop-shadow()`, `radial-gradient()`, `linear-gradient()`, `repeating-linear-gradient()`
- **Responsive & Accessibility Media Queries:** `@media (max-width: 700px)` for mobile layout; `@media (prefers-reduced-motion: reduce)` to disable scroll-driven animations and hide composited `.object`/`.fruit` layers

### JavaScript / DOM APIs (`journey.js`)
- **Feature & Preference Detection:** `matchMedia('(prefers-reduced-motion: reduce)')` (exits early if reduced motion is enabled, leaving `.enhanced` unapplied)
- **DOM & Accessibility:** `document.querySelector`, `document.querySelectorAll`, `document.createElement`, `classList.toggle`, `setAttribute`, `HTMLElement.inert`, `getComputedStyle`
- **Scroll & Animation Loop:** `requestAnimationFrame`, passive `scroll` listener (`{ passive: true }`), `resize` listener, `window.scrollY`, `window.scrollTo({ top, behavior: 'smooth' })`
- **SVG Path Animation:** `SVGGeometryElement.getTotalLength()` on `#signature` with `strokeDasharray` / `strokeDashoffset` driven by scroll progress

## Typography & Fonts

- **Body:** `Arial, sans-serif` (system font stack)
- **Headings (`h1`, `h2`, `.cards h3`):** `Georgia, serif` (system serif stack)
- No webfont files or external font providers are loaded.

## Asset Formats (`assets/`)

### Runtime WebP Assets (9 files, ~2.17 MB total)
Referenced by `index.html`:
- **Scene Backdrops (VP8 lossy WebP, `1600x900`):**
  - `assets/origin.webp` (235,032 B)
  - `assets/harvest.webp` (247,688 B)
  - `assets/packing.webp` (257,444 B)
  - `assets/buyer.webp` (140,136 B)
  - `assets/agreement.webp` (226,024 B)
  - `assets/harbor.webp` (231,986 B)
- **Foreground Cutouts (WebP with alpha):**
  - `assets/tree.webp` (`1035x1100`, 362,444 B)
  - `assets/basket.webp` (`1536x1024`, 260,332 B)
  - `assets/parcel.webp` (`1536x1024`, 238,396 B)

### Archival Original PNGs (`assets/original/`, 9 files, ~20.65 MB total)
Unmodified source artwork (not referenced by `index.html`):
- **8-bit RGB PNGs (`1672x941`):** `from_seed_to_fruitful_tree.png`, `artisan_harvest_in_a_golden_orchard.png`, `handcrafted_sourcing_and_packing_workshop.png`, `over_the_shoulder_product_catalog_review.png`, `warm_handshake_over_blank_contracts.png`, `miniature_cargo_harbor_at_golden_sunrise.png`
- **8-bit RGBA PNGs:** `handcrafted_golden_orange_fruit_tree.png` (`1217x1293`), `miniature_harvest_basket_with_golden_fruit.png` (`1536x1024`), `handcrafted_kraft_parcel_with_twine.png` (`1536x1024`)

## Build, Tooling & Dependencies

- **Package Manager / Dependencies:** None (`package.json` and `node_modules` do not exist).
- **Bundler / Transpiler:** None; `index.html` loads `styles.css` and `journey.js` directly.
- **Linters / Formatters / Tests:** None configured in the workspace.
- **Local Development Server:** Open `index.html` directly in a browser or serve via Python standard library (`python3 -m http.server 8000` per `README.md`).

## Planned Stack (Not Implemented)

`CONTEXT.md` documents a separate, unimplemented production architecture for a multi-page Vanya site:
- **Framework:** Next.js (App Router, SSG) with strict TypeScript and Tailwind CSS
- **Validation & Tooling:** `zod`, ESLint (`next/core-web-vitals`), Prettier, `pnpm`, `scripts/check-placeholders.mjs`, Playwright (`playwright-cli`)
- **Fonts:** `IBM Plex Sans` and `Noto Sans Devanagari` via `next/font/google`

None of these tools or files are present in the current workspace.
