# Testing & Verification

## 1. Current Test Setup

- **Automated tests:** None. There is no test runner, test suite, `package.json`, CI pipeline, linter, or typechecker in this workspace.
- **Scope:** All verification of the current static prototype (`index.html`, `styles.css`, `journey.js`) is manual.
- **Known prototype limitations (`README.md`):**
  - The `#enquiry` form is intentionally disabled (`<fieldset disabled>`) with no backend or email delivery.
  - `README.md` explicitly notes that production, accessibility, and mobile performance targets require further testing.

---

## 2. Local Verification Workflow

From `README.md`, the static site can be verified by opening `index.html` directly in a browser or serving the workspace locally with Python:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. No `npm` dependencies, build steps, or external network resources are required.

---

## 3. Documented Target Workflows (`CONTEXT.md`)

`CONTEXT.md` specifies verification workflows and quality gates intended for the planned Next.js multi-page production build (not yet present in this static reconstruction):

- **Placeholder verification (`CONTEXT.md` §3, §14):** `scripts/check-placeholders.mjs` / `pnpm placeholders` to scan for unresolved `TODO_CONFIRM:` values and fail production builds if any remain. *(Not present in this repo.)*
- **Static analysis (`CONTEXT.md` §8, §12):** ESLint (`next/core-web-vitals`), Prettier, and `tsc --noEmit` in CI. *(Not present in this repo.)*
- **Playwright verification checklist (`CONTEXT.md` §11):**
  1. Screenshots at `375px`, `768px`, and `1280px` viewport widths (light mode, and dark mode if enabled).
  2. **JavaScript disabled:** All content remains visible; form submits and reaches thanks page *(note: form submission does not apply to the disabled prototype form in `index.html`)*.
  3. **`prefers-reduced-motion: reduce`:** No animation runs; content is fully visible.
  4. **Keyboard-only pass:** Tab order, visible focus, skip link, and form completion.
  5. **Accessibility snapshot:** Landmarks, headings, labels, and accessible names.
  6. **Scroll test:** Progressive timeline draw with no layout shift.
  7. **Form validation:** Valid submit, invalid submit, and honeypot filled.
- **Lighthouse & SEO targets (`CONTEXT.md` §10, §12):**
  - Mobile Lighthouse: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.
  - Core Web Vitals: LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
  - First-load JS budget: < 100 KB per route (gzip).
  - Review passes with `web-design-guidelines` and `design-taste-frontend`, plus Google Rich Results Test / Schema.org validation for JSON-LD.

---

## 4. Browser & Visual Testing Considerations (Observed Implementation)

When manually or automatically testing this static prototype, verify the following behaviors directly tied to `index.html`, `styles.css`, and `journey.js`:

### Progressive Enhancement (No-JS)
- Without `journey.js`, `<html>` does not receive `.enhanced`.
- All seven `.shot` elements should render sequentially as `85vh` (`min-height: 420px`) sections, and `.controls` should remain hidden (`display: none`).

### Reduced Motion (`prefers-reduced-motion: reduce`)
- `journey.js` checks `matchMedia('(prefers-reduced-motion: reduce)').matches` once on load and exits early without adding `.enhanced`.
- As noted in `README.md`, reduced motion must be enabled **before** page load to disable the scroll animation (there is no dynamic `matchMedia` change listener).
- `styles.css` hides `.object` and `.fruit` overlays and resets `.shot > img:first-child` `transform: none` under `prefers-reduced-motion: reduce`.

### Scroll Timeline & Chapter Navigation (`.enhanced`)
- Verify sticky stage behavior (`position: sticky; top: 76px; height: calc(100svh - 76px)` on desktop; `top: 64px` below `700px` width) across the `750vh` (`700vh` mobile) scroll container.
- Verify `#progress` `scaleX` and `#count` (`01 / 07` to `07 / 07`) update during scroll and on window `resize`.
- Verify clicking chapter buttons (`01`–`07`) in `#chapters` scrolls smoothly to each shot and updates `aria-current="true"`.
- Verify inactive `.shot` elements receive `inert` and `aria-hidden="true"` so keyboard focus and screen readers only interact with the active shot.

### Responsive Layout (`max-width: 700px`)
- Verify header height change (`76px` → `64px`), hiding of `.edition` and `.scrollhint`, bottom placement of `.copy`, single-column collapse of `.cards` and `.enquiry fieldset`, and `object-position: 65% center` on background images.
- Check for horizontal overflow at `375px` width.

### Accessibility Checks
- Test `.skip` link (`Skip cinematic` → `#services`) on initial Tab press.
- Verify `3px solid #e1aa50` `:focus-visible` outlines on links and chapter buttons, and `44px` minimum height on `#chapters button`.
- Verify text contrast across dark scrims (`.shot:after`), `#f1d49e` Hindi tagline, `#8e4a27` card numerals, and `#4a5154` disabled form controls on `#eae4d9`.
