# Architecture

**Vanya — The Living Trade Journey** is a self-contained, static single-page HTML/CSS/JS prototype (`index.html`, `styles.css`, `journey.js`) with zero external runtime dependencies and no build step. It pairs a 7-scene scroll-driven cinematic sequence (`#journey`) with standard editorial sections (`#services`, `.process`, products, `#enquiry`).

> **Prototype vs. Target Scope:** `CONTEXT.md` specifies a future multi-page Next.js (App Router, TypeScript, Tailwind CSS) production application with a no-imagery constraint and a working server-side enquiry pipeline. The current workspace implements a static cinematic reconstruction prototype using locally stored `.webp` artwork and a disabled enquiry form (`<fieldset disabled>`).

---

## 1. High-Level Architecture

The application is structured as three static layers loaded directly by the browser:

1. **Document & Content Layer (`index.html`)**:
   - Fixed `<header>` with inline SVG brand mark, edition label, and primary `#enquiry` CTA.
   - `<main id="top">` containing:
     - `section#journey.journey` — 7 `.shot` scene containers and a `.controls` HUD inside `.stage`.
     - Four `section.content` blocks — `#services` (6 service cards), `.process` (4 steps), State Specialities (3 product cards), and `#enquiry` (disabled form).
   - `<footer>` with brand name and prototype disclaimer.
2. **Presentation Layer (`styles.css`)**:
   - Minified stylesheet defining color tokens (`--ink`, `--paper`, `--ochre`, `--clay`, `--charcoal`), base typography (`Arial, sans-serif` body; `Georgia, serif` display headings), unenhanced vertical scene layout, `.enhanced` sticky scrollytelling overrides, responsive `@media(max-width:700px)` rules, and `@media(prefers-reduced-motion:reduce)` fallbacks.
3. **Scroll & Animation Engine (`journey.js`)**:
   - Deferred IIFE (`<script src="journey.js" defer></script>`) that progressively enhances `#journey` into a sticky, scroll-scrubbed timeline when `prefers-reduced-motion: reduce` is not active.

---

## 2. Progressive Enhancement & Fallback Model

The layout uses a class-gated enhancement pattern on `<html>` (`document.documentElement`):

- **No-JS / Default State**:
  - `.shot` elements render in normal document flow (`position: relative; height: 85vh; min-height: 420px; overflow: hidden`) stacked vertically one after another.
  - `.controls` is hidden (`display: none`).
  - All scene copy and background images are immediately visible and accessible.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**:
  - `journey.js` checks `matchMedia('(prefers-reduced-motion: reduce)').matches` on load and returns early without adding `.enhanced`.
  - `styles.css` hides animated foreground overlays (`.object, .fruit { display: none }`), resets background image scaling (`.shot > img:first-child { transform: none }`), and forces `scroll-behavior: auto !important`.
- **Enhanced State (`.enhanced` on `<html>`)**:
  - Added by `journey.js` when reduced motion is not preferred.
  - `.enhanced .journey` expands to `calc(76px + 750vh)` on desktop (`calc(64px + 700vh)` at `max-width: 700px`) to create vertical scroll runway.
  - `.enhanced .stage` locks to the viewport (`position: sticky; top: 76px; height: calc(100svh - 76px)`; `top: 64px` on mobile).
  - `.enhanced .shot` stacks all 7 scenes in the same viewport (`position: absolute; inset: 0; opacity: 0; pointer-events: none`), with `.controls` revealed (`display: flex`).

---

## 3. Scroll & Scene State Model (`journey.js`)

`journey.js` derives all scene visibility, HUD indicators, and object transforms from a single normalized scroll position on every frame:

### Geometry & Travel Distance
- `distance()` computes the effective scroll travel range inside `.journey`:
  ```js
  journey.offsetHeight - stage.offsetHeight - parseFloat(getComputedStyle(journey).paddingTop)
  ```
  *(Note: `range()` is also defined on line 9 of `journey.js` but is unused in favor of `distance()`.)*

### Normalized Timeline Coordinates
On each `draw()` execution:
1. **Global progress (`p`)**: `clamp((window.scrollY - journey.offsetTop) / Math.max(1, distance()))` in `[0, 1]`.
2. **Continuous scene index (`t`)**: `p * (shots.length - 1)` in `[0, 6]` across the 7 `.shot` elements.
3. **Discrete active chapter (`current`)**: `Math.min(shots.length - 1, Math.floor(t + 0.5))` in `0..6`.
4. **Per-scene local progress (`local(i)`)**: `clamp(t - i + 0.5)` in `[0, 1]`, centering each scene's focal animation around `t = i`.
5. **Easing (`smooth(n)`)**: Clamped cubic Hermite interpolation `n * n * (3 - 2 * n)`.

### Scene Crossfade & Background Motion
For each scene `i` (`0..6`):
- Distance from active center: `d = Math.abs(t - i)`.
- Opacity: `alpha = 1 - smooth(clamp((d - 0.30) / 0.40))` — full opacity within `±0.30` of `i`, crossfading smoothly over the next `0.40`.
- Background image (`shot.firstElementChild`): `transform: scale(1.06 + clamp(t - i + 0.5) * 0.13) translateX((t - i) * -1.5%)` for subtle Ken Burns zoom and horizontal drift.

---

## 4. DOM / CSS / JS Interaction

### Accessibility & Pointer Synchronization
During each `draw()` pass, `journey.js` synchronizes DOM state with the active `current` chapter:
- `shot.classList.toggle('active', i === current)` — enables `pointer-events: auto` via `.enhanced .shot.active` (allowing interaction with links such as the Scene 07 CTA).
- `shot.inert = i !== current` and `shot.setAttribute('aria-hidden', String(i !== current))` — prevents keyboard focus and screen-reader traversal into off-screen/faded scenes.

### Chapter Navigation & HUD
- On initialization, `journey.js` reads `names = ['Origin','Harvest','Checks','Buyer','Paperwork','Shipment','Opportunity']` and appends 7 `<button type="button">` elements (`01`–`07`, with `aria-label` set to the chapter name) into `nav#chapters`.
- Clicking a chapter button calls `window.scrollTo({ top: journey.offsetTop + distance() * i / (shots.length - 1), behavior: 'smooth' })`.
- `draw()` updates:
  - `aria-current` on each chapter button (`"true"` for `i === current`, `"false"` otherwise).
  - `#progress` bar width via `transform: scaleX(p)`.
  - `#count` text (`01 / 07` through `07 / 07`).

### Z-Index Stacking Context
Each `.shot` creates a stacking context (`isolation: isolate`):
- `z-index: -3`: Background `.webp` (`shot > img:first-child`)
- `z-index: -2`: Foreground animated elements (`.object`, `.fruit`)
- `z-index: -1`: Directional dark gradient scrim (`.shot:after`)
- `z-index: 0`: `.listing`, `.paper`, and `.copy` text block
- `z-index: 5`: `.enhanced .controls` bottom HUD bar
- `z-index: 20`: Fixed `<header>`
- `z-index: 100`: `.skip` link (`Skip cinematic`)

---

## 5. Rendering & Animation Pipeline

### Frame Scheduling
- `scroll` (registered `{ passive: true }`) and `resize` listeners invoke `request()`.
- `request()` uses a `pending` boolean flag to coalesce events into a single `requestAnimationFrame(draw)` call per frame.
- `draw()` runs once immediately on script initialization to set the initial frame state.
- Visual updates target compositor-friendly properties (`transform`, `opacity`), plus `strokeDashoffset` on `#signature`.

### Per-Scene Foreground Choreography
| Scene | Index | Animated Selectors | Behavior Driven by `local(i)` |
| :--- | :--- | :--- | :--- |
| `01 / ORIGIN` | `0` | `.seed`, `.tree` | `.seed` scales `1 -> 2` and fades out; `.tree` scales `0.04 -> 1` and fades in |
| `02 / PROCUREMENT` | `1` | `.basket`, `.fruit` (`.f1`–`.f3`) | `.basket` rises (`translateY(35% -> 0)`) and untilt-rotates (`-8deg -> 0`); 3 fruits fall `43vh` with staggered delay (`- i * 0.18`), rotate `270deg`, and fade out |
| `03 / SUPPLIER CHECKS` | `2` | `.parcel` | Translates in from `(32%, 20%)`, scales `0.6 -> 1`, rotates `-12deg -> 0deg`, fades in |
| `04 / LEAD SALES` | `3` | `.listing` | Enquiry card translates `translateY(24% -> 0)` and scales `0.85 -> 1`, fades in |
| `05 / COMPLIANCE` | `4` | `.paper`, `#signature` | Document card translates `translateY(28% -> 0)` and rotates `9deg -> 0deg`; SVG `#signature` path draws via `strokeDashoffset` over `[0.2, 0.85]` |
| `06 / SHIPMENT READINESS` | `5` | `.cargo` | CSS-rendered container translates diagonally (`-7vw`, `+25vh`) and fades out after `0.85` |
| `07 / OPPORTUNITY` | `6` | *(none)* | Copy-only finale with `.cta` link to `#enquiry` |

---

## 6. Data Flow

Data flow is strictly unidirectional and local to the browser:

```
index.html (static DOM: copy, scenes, cards, disabled form)
   │
   ├──▶ styles.css (tokens, base layout, .enhanced & responsive rules)
   │
   └──▶ journey.js
          ├── Reads: window.scrollY, journey/stage layout metrics, #signature.getTotalLength()
          ├── Computes: p, t, current, local(i), smooth()
          └── Writes: inline transform/opacity/strokeDashoffset, .active, inert,
                      aria-hidden, aria-current, #progress, #count
```

There are no network requests, no client-side state persistence, no external APIs, and no form submission handler (`#enquiry` `<fieldset>` is `disabled`).
