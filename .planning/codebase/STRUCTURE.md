# Codebase Structure

This workspace contains a self-contained static prototype of **Vanya — The Living Trade Journey**, along with original source artwork and the business specification document (`CONTEXT.md`).

---

## 1. Directory Layout

```text
vanya-cinematic-reconstruction/
├── index.html                  # Single-page document: header, 7-scene journey, content sections, footer
├── styles.css                  # Minified stylesheet: tokens, base/enhanced layouts, responsive & reduced-motion rules
├── journey.js                  # Scroll-driven timeline engine and chapter navigation
├── README.md                   # Local run instructions, file inventory, and prototype limitations
├── CONTEXT.md                  # Business context & target Next.js multi-page specification
├── assets/                     # Runtime optimized WebP imagery (9 files, ~2.2 MB total)
│   ├── agreement.webp
│   ├── basket.webp
│   ├── buyer.webp
│   ├── harbor.webp
│   ├── harvest.webp
│   ├── origin.webp
│   ├── packing.webp
│   ├── parcel.webp
│   ├── tree.webp
│   └── original/               # Unmodified source PNG artwork (9 files, ~21 MB total; unused at runtime)
│       ├── artisan_harvest_in_a_golden_orchard.png
│       ├── from_seed_to_fruitful_tree.png
│       ├── handcrafted_golden_orange_fruit_tree.png
│       ├── handcrafted_kraft_parcel_with_twine.png
│       ├── handcrafted_sourcing_and_packing_workshop.png
│       ├── miniature_cargo_harbor_at_golden_sunrise.png
│       ├── miniature_harvest_basket_with_golden_fruit.png
│       ├── over_the_shoulder_product_catalog_review.png
│       └── warm_handshake_over_blank_contracts.png
└── .planning/
    └── codebase/               # Codebase analysis documents (ARCHITECTURE.md, STRUCTURE.md)
```

---

## 2. Key Files and Their Roles

| File | Lines | Role |
| :--- | :--- | :--- |
| `index.html` | 16 | Entrypoint and full DOM structure: `<a class="skip">`, fixed `<header>` with inline SVG arch-and-seed logo, `<section id="journey">` (`.stage` with 7 `.shot` divs and `.controls`), `<section id="services">` (6 `<article>` cards), `<section class="content process">` (4 steps), products section (`Kodo millet`, `Seed lac`, `Turmeric`), `<section id="enquiry">` (offline `<fieldset disabled>` form), and `<footer>`. |
| `styles.css` | 1 | Minified CSS defining `:root` palette tokens (`--ink: #17302b`, `--paper: #f4efe6`, `--ochre: #c8892b`, `--clay: #b5653a`, `--charcoal: #1e2326`), layout and typography rules, `.shot` and foreground object positioning (`.tree`, `.seed`, `.basket`, `.fruit`, `.parcel`, `.listing`, `.paper`, `.cargo`), `.enhanced` sticky stage rules, `@media(max-width:700px)` mobile overrides, and `@media(prefers-reduced-motion:reduce)` fallbacks. |
| `journey.js` | 24 | Client-side scroll timeline controller. Checks `prefers-reduced-motion`, adds `.enhanced` to `<html>`, builds 7 chapter buttons in `#chapters`, measures `.journey`/`.stage` scroll distance, and drives `transform`, `opacity`, `strokeDashoffset`, `inert`, `aria-hidden`, `aria-current`, `#progress`, and `#count` inside a `requestAnimationFrame` loop. |
| `README.md` | 23 | Documents how to serve the static site locally (`python3 -m http.server 8000`), lists workspace contents, and notes prototype limitations. |
| `CONTEXT.md` | 311 | Authoritative business context, voice/content rules, WCAG/performance targets, placeholder protocol (`TODO_CONFIRM:`), and the target multi-page Next.js App Router architecture. |

---

## 3. Asset Organization (`assets/` & `assets/original/`)

All runtime imagery is stored in `assets/` as `.webp` files. The original `.png` renders are preserved unmodified in `assets/original/` and are not referenced by `index.html`, `styles.css`, or `journey.js`.

| Runtime Asset (`assets/`) | Size | Used In (`index.html`) | Corresponding Source (`assets/original/`) |
| :--- | :--- | :--- | :--- |
| `origin.webp` | 230 KB | Scene `01 / ORIGIN` background | `from_seed_to_fruitful_tree.png` (2.3 MB) |
| `tree.webp` | 354 KB | Scene `01 / ORIGIN` foreground `.object.tree` | `handcrafted_golden_orange_fruit_tree.png` (2.0 MB) |
| `harvest.webp` | 242 KB | Scene `02 / PROCUREMENT` background | `artisan_harvest_in_a_golden_orchard.png` (2.5 MB) |
| `basket.webp` | 255 KB | Scene `02 / PROCUREMENT` foreground `.object.basket` | `miniature_harvest_basket_with_golden_fruit.png` (2.2 MB) |
| `packing.webp` | 252 KB | Scene `03 / SUPPLIER CHECKS` background | `handcrafted_sourcing_and_packing_workshop.png` (2.5 MB) |
| `parcel.webp` | 233 KB | Scene `03 / SUPPLIER CHECKS` `.object.parcel` & Scene `04 / LEAD SALES` `.listing` thumbnail | `handcrafted_kraft_parcel_with_twine.png` (2.4 MB) |
| `buyer.webp` | 137 KB | Scene `04 / LEAD SALES` background | `over_the_shoulder_product_catalog_review.png` (2.0 MB) |
| `agreement.webp` | 221 KB | Scene `05 / COMPLIANCE` background | `warm_handshake_over_blank_contracts.png` (2.4 MB) |
| `harbor.webp` | 227 KB | Scene `06 / SHIPMENT READINESS` & Scene `07 / OPPORTUNITY` background | `miniature_cargo_harbor_at_golden_sunrise.png` (2.3 MB) |

---

## 4. Where to Add or Modify Scenes, Content, and Styles

### Adding or Modifying a Cinematic Scene
1. **Markup (`index.html`)**: Add or edit a `<div class="shot">` inside `<div class="stage">` (lines 5–11). Each `.shot` expects a background `<img>` as its first child, optional `.object` / `.fruit` elements, and a `.copy` container.
2. **Timeline & Motion (`journey.js`)**:
   - Update `names` (line 5) to match the number and labels of `.shot` elements.
   - Add or adjust the `local(i)` animation block (lines 15–20) for any foreground objects in the scene.
   - Update the hardcoded `/ 07` denominator in `#count` (line 21, and initial HTML on `index.html` line 12) if the scene count changes.
3. **Scroll Runway & Object Styles (`styles.css`)**:
   - Adjust `.enhanced .journey { height: calc(76px + 750vh) }` (and `700vh` inside `@media(max-width:700px)`) to tune scroll pacing per scene.
   - Define positioning/sizing for any new `.object` selectors in both desktop and `@media(max-width:700px)` blocks.

### Modifying Editorial Sections & Enquiry Form
- **Services, Process, Products, Footer**: Edit the corresponding `<section class="content">` or `<footer>` blocks in `index.html` (lines 13–16) and their grid/card rules (`.cards`, `.steps`, `.process`, `footer`) in `styles.css`.
- **Enquiry Form**: Located in `section#enquiry` (`index.html` line 16). Currently wrapped in `<fieldset disabled>` with no `action` or `method`; enabling live submissions requires removing `disabled` and wiring a backend/Server Action per `CONTEXT.md` §5.

### Replacing or Adding Visual Assets
- Place optimized `.webp` files in `assets/` and reference them in `index.html`.
- Keep unmodified source artwork in `assets/original/` if preserving originals.

### Transitioning to Production
- Refer to `CONTEXT.md` (§4–§14) for the planned Next.js App Router directory layout (`app/`, `components/`, `content/`, `lib/`, `scripts/`), placeholder validation (`check-placeholders.mjs`), and visual/copy constraints.
