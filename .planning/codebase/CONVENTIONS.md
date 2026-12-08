# Coding Conventions

This workspace is a self-contained static HTML/CSS/JavaScript prototype (`index.html`, `styles.css`, `journey.js`, `assets/`). There is no package manager, build tool, linter, or formatter configured in the repository (`package.json`, ESLint, and Prettier config files are not present). `CONTEXT.md` documents additional conventions for a planned Next.js + TypeScript + Tailwind production version that is not implemented here.

---

## 1. HTML Conventions (`index.html`)

### Formatting & Structure
- **Compact formatting:** `index.html` is written in a dense, minified-style layout (16 lines total) with lowercase `<!doctype html>`, `<head>` elements on line 1, and each major section or `.shot` block on a single line without indentation.
- **Metadata & progressive enhancement:**
  - Declares `<html lang="en">`, `<meta charset="utf-8">`, and `<meta name="viewport" content="width=device-width, initial-scale=1">`.
  - Sets `<meta name="robots" content="noindex,nofollow">` for prototype/preview safety.
  - Loads `styles.css` in `<head>` and `journey.js` with `defer` so parsing is non-blocking.

### Semantic Landmarks & Heading Hierarchy
- **Skip link:** First element inside `<body>` is `<a class="skip" href="#services">Skip cinematic</a>`.
- **Landmarks:** Uses `<header>`, `<main id="top">`, `<section>` (with `aria-label="Illustrated trade journey"` on `#journey`), `<nav id="chapters" aria-label="Jump to chapter">`, `<article>` for service and product cards, and `<footer>`.
- **Headings:**
  - Single `<h1>` in Shot 01 (`From origin,<br>ready to ship.`).
  - `<h2>` for Shots 02–07 and each content section (`Trade, made clearer.`, `Four clear steps.`, `Products we work with.`, `Request a lot quote.`).
  - `<h3>` for service cards and product cards.

### Multilingual, Labels & SVG Patterns
- **Language attribute:** Hindi tagline in Shot 01 is marked with `<small lang="hi">मूल स्रोत से, भेजने के लिए तैयार।</small>`.
- **Eyebrow labels:** Uppercase section/chapter prefixes using `<span class="eyebrow">` in shots (`01 / ORIGIN` through `07 / OPPORTUNITY`) and `<p class="eyebrow">` in content sections (`WHAT WE DO`, `HOW A LOT WORKS`, `STATE SPECIALITIES`, `START A CONVERSATION`).
- **SVGs & images:**
  - Inline SVGs use `aria-hidden="true"` (brand logo mark `viewBox="0 0 30 36"`, signature path `#signature` `viewBox="0 0 180 60"`).
  - Scene background images have descriptive `alt` text; composited overlay images (`tree.webp`, `basket.webp`, `parcel.webp`) use `alt=""`.
- **Prototype form:** `#enquiry` wraps controls in `<form><fieldset disabled>` with implicit `<label>Label<input></label>` / `<select>` nesting (no `for`/`id`, `name`, `autocomplete`, or `action` attributes).

---

## 2. CSS Conventions (`styles.css`)

### Formatting & Architecture
- **Single-line stylesheet:** `styles.css` is formatted as a single line (6,158 bytes) with no CSS preprocessor or utility framework.
- **Global reset:** `*{box-sizing:border-box}` and `body{margin:0;...}`.

### CSS Custom Properties
Defined in `:root`:
- `--ink: #17302b` — primary text, dark header/stage/footer backgrounds, signature stroke
- `--paper: #f4efe6` — page background, light surfaces, light text
- `--ochre: #c8892b` — defined in `:root` (accent/highlight hexes such as `#e1aa50`, `#e0b76d`, `#f6cf83`, `#d4a451` are used inline)
- `--clay: #b5653a` — `.steps` top border
- `--charcoal: #1e2326` — defined in `:root`
- Note: `.cards small` uses `#8e4a27` directly (documented as `--clay-text` in `CONTEXT.md` §6 for WCAG AA contrast on parchment).

### Naming Patterns
- **Semantic flat class names:** Lowercase single-word or short names without BEM or utility prefixes:
  - Layout/chrome: `.skip`, `.brand`, `.edition`, `.eyebrow`, `.controls`, `.cta`, `.content`, `.cards`, `.products`, `.steps`, `.process`, `.enquiry`
  - Cinematic stage: `.journey`, `.stage`, `.shot`, `.copy`, `.finale`, `.track`, `.scrollhint`
  - Animated objects: `.object`, `.seed`, `.tree`, `.basket`, `.fruit`, `.f1`, `.f2`, `.f3`, `.parcel`, `.listing`, `.paper`, `.cargo`
- **State classes & attributes:**
  - `.enhanced` added to `<html>` by `journey.js` to activate sticky scroll-timeline styles.
  - `.active` toggled on the current `.shot`.
  - `[aria-current=true]` used to style the active chapter button in `<nav>`.

### Typography, Layout & Responsive Rules
- **Font stacks & fluid scale:** `16px/1.6 Arial,sans-serif` for body; `Georgia,serif` for headings with tight negative tracking (`letter-spacing:-.05em` / `-.04em`) and `clamp()` sizing (`clamp(3rem,6.7vw,7.5rem)` in `.copy`, `clamp(2.8rem,5vw,5rem)` in `.content h2`).
- **Grid hairline technique:** `.cards` uses `display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#c6b9a7;border:1px solid #c6b9a7` with `background:var(--paper)` on `<article>`.
- **Desktop-first breakpoint:** `@media(max-width:700px)` reduces header height (`76px` → `64px`), hides `.edition` and `.scrollhint`, shifts `.copy` to bottom, collapses `.cards` and `.enquiry fieldset` to `1fr`, and stacks `footer` vertically.

### Accessibility & Motion
- **Focus ring:** `a:focus-visible,button:focus-visible{outline:3px solid #e1aa50;outline-offset:4px}`.
- **Skip link:** Positioned at `top:-100px`, revealed at `top:0` on `:focus`.
- **Touch targets:** `nav button` sets `min-height:44px`.
- **Contrast scrims:** `.shot:after` applies multi-stop dark gradients (`#10231f...`) behind `.copy`.
- **Reduced motion:** `@media(prefers-reduced-motion:reduce)` forces `scroll-behavior:auto!important`, hides `.object,.fruit`, and sets `.shot>img:first-child{transform:none}`.

---

## 3. JavaScript Conventions (`journey.js`)

### Module & Formatting
- **IIFE wrapper:** Entire script is wrapped in `(() => { ... })()` (24 lines, compact formatting, vanilla ES6+, zero external dependencies).
- **Naming:** Concise lowercase variables and helpers (`root`, `journey`, `stage`, `shots`, `nav`, `names`, `clamp`, `smooth`, `obj`, `set`, `path`, `len`, `distance`, `buttons`, `pending`, `draw`, `request`).

### Progressive Enhancement & Accessibility
- **Motion check on load:** Immediately returns if `matchMedia('(prefers-reduced-motion: reduce)').matches` is true, leaving `.enhanced` unapplied so all shots remain visible in document flow.
- **Dynamic chapter controls:** Generates `<button type="button">` elements inside `#chapters` with zero-padded labels (`01`–`07`), `aria-label` from `names`, and `aria-current` state.
- **Visibility management:** Inactive `.shot` elements receive `shot.inert = i !== current` and `shot.setAttribute('aria-hidden', String(i !== current))`.

### Animation & Performance
- **Passive scroll + rAF batching:** `scroll` (`{passive:true}`) and `resize` listeners call `request()`, which schedules `requestAnimationFrame(draw)` via a `pending` guard.
- **Compositor-friendly properties:** Animates `transform` and `opacity` (plus `strokeDashoffset` for `#signature` and `scaleX` for `#progress`).

---

## 4. Asset & Planned Next.js Conventions

- **Assets (`assets/`):** Nine optimized `.webp` files power `index.html`; original `.png` files are preserved unmodified in `assets/original/` using descriptive `snake_case` filenames.
- **Planned production rules (`CONTEXT.md`):** Documents target conventions for a separate Next.js App Router + TypeScript + Tailwind build (IBM Plex Sans / Noto Sans Devanagari fonts, `TODO_CONFIRM:` placeholder protocol, plain voice with banned hype words, `transform`/`opacity`-only motion, and `zod`-validated form handling).
