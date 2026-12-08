# Codebase Concerns

Observed across `index.html`, `styles.css`, `journey.js`, `README.md`, `CONTEXT.md`, and `assets/`.

## 1. Technical Debt & Prototype-vs-Spec Divergence

- **Disabled enquiry form & no backend:** `index.html` wraps the enquiry form in `<fieldset disabled>` with the notice `"This is an offline design prototype. Enquiry delivery is not configured."` Inputs lack `name`, `type`, `autocomplete`, validation, honeypot, and a `POST` action/redirect (`/contact/thanks`) as required in `CONTEXT.md` (§5).
- **Unimplemented multi-page Next.js architecture:** `CONTEXT.md` (§4, §8, §14) specifies a Next.js App Router + TypeScript + Tailwind CSS application with dedicated routes (`/services/[slug]`, `/products/[slug]`, `/process`, `/about`, `/contact`, `/privacy`), `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, JSON-LD, and `scripts/check-placeholders.mjs`. The current workspace is a 3-file static prototype (`index.html`, `styles.css`, `journey.js`) with no `package.json` or build pipeline.
- **Conflicting imagery direction:** `CONTEXT.md` (§6) specifies `"Imagery: none until we have real photos of real lots"`, whereas `README.md` notes this reconstruction intentionally departs from that constraint by using 9 illustrated WebP scenes/objects (`assets/*.webp`).
- **Unverified Hindi copy:** `index.html` renders `<small lang="hi">मूल स्रोत से, भेजने के लिए तैयार।</small>`, which `CONTEXT.md` (§3) flags as `"needs review by a native Hindi reader before launch"`.
- **Dead helper in `journey.js`:** Line 9 defines `const range=()=>journey.offsetHeight-stage.offsetHeight-stage.offsetTop+journey.offsetTop; // use sticky travel distance below`, which is never called (line 10 defines and uses `distance()` instead).
- **Single-line unformatted source files:** `styles.css` is a single 6,158-byte line and `index.html` packs entire sections onto single lines, making code review and diffing harder.

## 2. Browser Compatibility & Runtime Edge Cases

- **`HTMLElement.inert` support:** `journey.js` (line 14) sets `shot.inert = i !== current;` on inactive scenes. Older browsers without native `inert` support will not block keyboard focus on inactive scenes, though `aria-hidden` is also toggled.
- **Static `prefers-reduced-motion` check in JS:** `journey.js` (line 3) evaluates `matchMedia('(prefers-reduced-motion: reduce)').matches` once at startup. If a user toggles reduced motion while the page is open, `enhanced` mode stays active (`styles.css` hides `.object,.fruit`, while `.enhanced .shot` keeps scenes 2–7 at `opacity: 0` unless reloaded).
- **Modern CSS dependency:** `styles.css` relies on `100svh`, `clamp()`, `min()`, `inset`, `aspect-ratio`, and `border-block` without legacy fallbacks.

## 3. Performance Considerations

- **Eager loading of all 11 `<img>` elements:** `index.html` loads all 9 `assets/*.webp` files (~2.1 MB total; `harbor.webp` and `parcel.webp` are each referenced twice) eagerly without `loading="lazy"`, `decoding="async"`, `srcset`, or explicit `width`/`height` attributes.
- **Oversized overlay assets:** `assets/basket.webp` (`1536x1024`, 260 KB), `assets/parcel.webp` (`1536x1024`, 238 KB), and `assets/tree.webp` (`1035x1100`, 362 KB) are high-resolution images rendered as smaller foreground overlays (`26%`, `34%`, and `min(37vw, 550px)` width; `parcel.webp` is also rendered at `70%` of `23%` inside `.listing`).
- **Simultaneous `will-change` and per-frame DOM writes:** `styles.css` applies `will-change: opacity` to all 7 `.enhanced .shot` layers at once, and `journey.js` `draw()` updates inline `transform`, `opacity`, and `strokeDashoffset` across all 7 shots and objects on every scroll animation frame without culling off-screen scenes.
- **System font usage vs spec:** `styles.css` uses `Arial, sans-serif` and `Georgia, serif` instead of `IBM Plex Sans` and `Noto Sans Devanagari` (`CONTEXT.md` §6), relying on OS fallback fonts for Devanagari.

## 4. Accessibility & Responsive Gaps

- **Missing `width`/`height` on `<img>` tags:** Leaves images without intrinsic aspect ratios before decode, risking layout shift (CLS) in non-enhanced/no-JS vertical stacking.
- **Form semantics (`index.html` line 16):** Form controls have `<label>` wrappers but lack `type` (`email`/`tel`), `name`, `autocomplete`, and `aria-describedby` error associations.
- **Hindi text sizing:** `CONTEXT.md` (§6) requires Hindi text to be `>= 1.1rem` with `line-height >= 1.7`. `index.html` renders the Hindi tagline inside `<small lang="hi">` (smaller than `1rem`, inheriting `line-height: 1.6`).
- **Low-opacity nav buttons over variable artwork:** `.enhanced .controls` sets `nav button` to `opacity: .65` white text over `linear-gradient(transparent, #10231fd9)`, which can reduce contrast depending on the underlying scene brightness.
- **Skip link & active scene focus:** `<a class="skip" href="#services">Skip cinematic</a>` bypasses `#journey` entirely; in enhanced mode, scrolling slightly away from scene 7 can set `shot.inert = true` while focus is on `.finale .cta`.

## 5. Missing Tests, Tooling & CI

- **No package/tooling setup:** No `package.json`, ESLint, Stylelint, Prettier, TypeScript, or `check-placeholders.mjs` script is present.
- **No automated verification:** None of the `CONTEXT.md` (§11, §12) checks are automated or present—no Playwright responsive/no-JS/reduced-motion/keyboard/form tests and no Lighthouse CI checks.

## 6. Asset & Repository Hygiene

- **Large source PNGs in `assets/original/`:** `assets/original/` holds 9 PNG files totaling ~20.5 MB out of the 23 MB `assets/` directory. Keeping raw PNGs alongside WebP assets is useful for provenance (`README.md`), but they should be excluded from production web deployments.
- **Not a Git repository:** Running `git status` reports the workspace is not initialized as a Git repository, so there is no commit history or `.gitignore`.
- **Prototype SEO state:** `index.html` sets `<meta name="robots" content="noindex,nofollow">` and omits favicon, canonical URL, Open Graph metadata, and JSON-LD.
