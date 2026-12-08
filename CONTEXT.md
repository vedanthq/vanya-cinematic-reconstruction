# CONTEXT.md — Vanya website (Next.js, multi-page)

> Read this file first, every session. It is the source of truth for what Vanya is, what the site must say, what it must never say, and how to build it. Where a skill's defaults conflict with this file, **this file wins**.

---

## 1. What Vanya is

Vanya is a service company for **state specialities** (kodo millet, seed lac, turmeric and others). It handles:

1. Procurement for exporters
2. Compliance paperwork before shipment
3. Verified suppliers
4. Lead sales
5. Real estate consulting
6. Automation development

**Stage:** early. The site must not claim more than the business has today. When in doubt, say less and be specific.

**Founder context:** solo founder (Vedant), cloud-infrastructure background. No team page, no named people until business details are confirmed.

## 2. Audience and goal

- **Visitors:** exporters and importers who want reliable origin and the paperwork done.
- **Goal:** understand the offer in under 30 seconds, then send an enquiry.
- **One action per page:** "Request a lot quote" or "Talk to us". Every page ends in one of these. No competing CTAs.

## 3. Voice and content rules

- Plain, specific, honest. Short sentences. Say what we do and what happens next.
- **Banned:** hype words (world-class, premium, best-in-class, revolutionary), countdowns, fake scarcity, "trusted by", "leading", "years of experience", any number we cannot back up.
- **Headline (home):** "From origin, ready to ship."
- **Subhead (home):** "Procurement, compliance and verified suppliers for state specialities, with the paperwork done before the lot leaves."
- **Hindi:** used for short lockups only (tagline, section labels). Current tagline: `मूल स्रोत से, भेजने के लिए तैयार।` — **needs review by a native Hindi reader** before launch.

### Trust without faking it

Never add until real and approved: testimonials, client logos, certifications, licences, sales numbers, "verified" badges, awards, press mentions, team photos, stock photos presented as our operations.

Use what we actually have: a clear process, named services, per-product origin and checks, and a visible enquiry route.

### Placeholder protocol

Anything unconfirmed lives in `content/` or `lib/site-config.ts` as a value starting with `TODO_CONFIRM:` and renders visibly as a dashed-underlined bracket, e.g. `[Registered address — pending]`.

- A script `scripts/check-placeholders.mjs` scans the build for `TODO_CONFIRM:` and **fails the production build** if any remain (no override in production; preview and local builds allow placeholders automatically). Run `pnpm placeholders` for a non-failing inventory.
- Placeholders must also be excluded from structured data and metadata (no fake address, phone or legal name in JSON-LD).

## 4. Sitemap and page specs

| Route | Purpose | Primary CTA |
| :-- | :-- | :-- |
| `/` | 30-second pitch, services overview, process teaser, products teaser | Request a lot quote |
| `/services` | The six services as cards, each linking to its page | Talk to us |
| `/services/[slug]` | One page per service (6) | Talk to us |
| `/process` | "How a lot works" — the signature scroll-drawn four steps (full version) | Request a lot quote |
| `/products` | Index of kodo millet, seed lac, turmeric | Request a lot quote |
| `/products/[slug]` | One page per product: origin, availability, checks | Request a lot quote |
| `/about` | What Vanya is, how we work, what we do not claim. No team photos until approved | Talk to us |
| `/contact` | Enquiry form (the real form) + contact details | (the form) |
| `/privacy` | Privacy notice for enquiry data (draft; needs legal review) | — |
| `/terms` | Optional, add only when entity confirmed | — |
| `not-found.tsx` | Plain 404 with link to `/contact` and `/products` | Talk to us |

Service slugs: `procurement`, `compliance-paperwork`, `verified-suppliers`, `lead-sales`, `real-estate-consulting`, `automation-development`.
Product slugs: `kodo-millet`, `seed-lac`, `turmeric`.

The homepage keeps the original section order: hero → six service cards → "How a lot works" → products → enquiry form → footer. Sub-pages go deeper; they do not repeat the whole homepage.

### Page content contracts

**Home hero:** headline, one subhead, one button. Hindi tagline below the headline.

**Service card (home and `/services`):** name + one line of what it does. Hover: subtle lift (`translateY(-4px)`) and colour shift to ochre. No bounce.

**Service page:** what it is (2–3 sentences) → what we do (list) → what we need from you → what you get → CTA. No pricing, timelines or outcomes we cannot guarantee.

**Product page — only what we can back up:**
- Origin (district, state) — `TODO_CONFIRM` until verified
- Availability (season, lot size) — `TODO_CONFIRM`
- Checks we run on each lot — `TODO_CONFIRM`
- Documents we prepare for this product — `TODO_CONFIRM`
- Enquiry CTA pre-selecting the product (`/contact?product=kodo-millet`)
- If a field is not confirmed, show the placeholder. Do not fill it with plausible-sounding text.

**Process (`/process` and home teaser):** four steps — **Origin → Check → Paperwork → Ship**. Each step: a title, one line, what the buyer receives at that step.

**Contact:** form fields below, plus company details block (placeholders until confirmed).

## 5. Enquiry form

**Fields:** name, company, **email or phone** (needed to reply), product (kodo millet / seed lac / turmeric / other), quantity (free text with unit), destination country. Optional free-text note is acceptable.

**Requirements**
- Works **without JavaScript**: native `<form method="post">` handled by a Server Action or Route Handler that returns a redirect to `/contact/thanks`. JS only enhances (inline validation, pending state).
- Server-side validation with `zod`. Honeypot field. Basic rate limiting (per IP).
- Delivers to a **real inbox that is monitored** via a transactional email provider (Resend or SMTP — decide, see §13). No dummy submissions, no `console.log` as a "send".
- Confirmation: a visible success state (`/contact/thanks`) and an auto-acknowledgement email only if the inbox is genuinely monitored.
- Do not store enquiries in a database in v1 unless asked. If stored later, document retention in `/privacy`.
- Env vars: `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `EMAIL_PROVIDER_API_KEY`. Never commit secrets.
- Error state: plain message and the fallback contact email.

## 6. Visual system

**Colours (tokens in `app/globals.css` as CSS variables, mapped into Tailwind theme):**

| Token | Hex | Use |
| :-- | :-- | :-- |
| `--charcoal` | `#1E2326` | Body text |
| `--ink` | `#17302B` | Headings, primary buttons, accents |
| `--parchment` | `#F4EFE6` | Page background |
| `--ochre` | `#C8892B` | Hover fills, borders, highlights |
| `--clay` | `#B5653A` | Step lines, large numerals, borders |
| `--clay-text` | `#8E4A27` | Small clay text (passes AA on parchment) |
| `--muted` | `#4A5154` | Secondary text |

**Contrast rule (WCAG AA):** ochre and clay do **not** pass as small text on parchment. Use them for fills, borders, lines and large display only. Button hover: ochre background with charcoal text.

**Dark mode:** optional. If added, define all tokens twice (`prefers-color-scheme` plus a `data-theme` override) and verify AA in both.

**Type:** IBM Plex Sans (headings and body) and Noto Sans Devanagari (Hindi). Load both via `next/font/google` with `display: swap`, subset to what is needed, and give each a real fallback stack. Hindi must be readable: minimum 1.1rem, line-height ≥ 1.7.

**Logo:** an arch with a seed inside. SVG, inline. Animates **once** on load (arch rises, seed pops), then stays still. Static under reduced motion.

**Avoid:** leaves, recycling symbols, globes, generic eco graphics, stock photos of farmers, gradients that read as "tech startup".

**Imagery:** none until we have real photos of real lots. Use typography, rules, and simple SVG shapes. Every image added later needs alt text and a note on its source.

## 7. Motion

Motion must explain something: a step, a change of state, a confirmation. Decorative motion is minimal.

- **Signature moment:** the four-step process line draws itself as the visitor scrolls; each step becomes active as it is reached.
- **Logo mark:** one-time load animation.
- **Service cards:** lift + colour shift on hover/focus. Nothing bounces.
- **Form:** confirmation state change only.
- **Technical rules**
  - Animate **`transform` and `opacity` only**.
  - Scroll-linked effect: drive a CSS variable from a passive scroll listener in `requestAnimationFrame` (or CSS scroll-driven animations with a fallback). No heavy animation libraries.
  - **Reduced motion:** every animation has a static fallback. Under `prefers-reduced-motion: reduce`, show the full line and all steps at full opacity immediately.
  - **No-JS:** content must be visible and complete without JavaScript. Hidden pre-reveal states are applied only after JS adds a class to `<html>`.

## 8. Tech stack

- **Next.js** (current stable, **App Router**), **TypeScript** (strict), **Tailwind CSS**.
- **Server Components by default.** Client components only for the scroll-linked process, form enhancement and logo if needed.
- **Static-first:** pre-render all marketing pages (SSG). Only the form handler is dynamic.
- Content in typed data files (`content/services.ts`, `content/products.ts`) — no CMS in v1. Pages render from these.
- `next/font`, `next/image`, `next/link`. No client-side data fetching for page content.
- Lint: ESLint (`next/core-web-vitals`), Prettier. Add `tsc --noEmit` to CI.
- Hosting: Vercel or any Node host (decide, §13). Region close to India if the host allows.

### Suggested structure

```
app/
  layout.tsx            # fonts, global metadata, header/footer, JSON-LD Organization
  page.tsx              # home
  services/page.tsx
  services/[slug]/page.tsx
  products/page.tsx
  products/[slug]/page.tsx
  process/page.tsx
  about/page.tsx
  contact/page.tsx
  contact/thanks/page.tsx
  privacy/page.tsx
  not-found.tsx
  sitemap.ts
  robots.ts
  opengraph-image.tsx   # default OG image; per-route overrides where useful
  api/enquiry/route.ts  # or a Server Action in contact/actions.ts
components/
  logo-mark.tsx, site-header.tsx, site-footer.tsx, service-card.tsx,
  process-steps.tsx (client), enquiry-form.tsx, placeholder.tsx, json-ld.tsx
content/
  services.ts, products.ts, process.ts
lib/
  site-config.ts        # name, url, contact (TODO_CONFIRM values), social
  seo.ts                # metadata helpers
scripts/
  check-placeholders.mjs
CONTEXT.md
DESIGN.md               # derived design notes (see §11)
```

## 9. SEO

**Principles:** accurate, specific, crawlable, fast. No keyword stuffing, no claims in titles or descriptions that the page cannot support.

**Metadata (Next Metadata API)**
- `metadataBase` set from `NEXT_PUBLIC_SITE_URL`.
- Title template: `%s | Vanya`. Home title: `Vanya — From origin, ready to ship`.
- One unique `<title>` (≤ 60 chars) and `description` (≤ 155 chars) per route, generated via `generateMetadata` for dynamic routes.
- Canonical URL on every page; `alternates.canonical`.
- Open Graph + Twitter card with `opengraph-image`. No fake imagery.
- `robots`: index, follow in production; **noindex on preview deployments** (use env check).

**Search intent to cover (write naturally, once per relevant page):**
- Procurement and sourcing of kodo millet, seed lac, turmeric for exporters
- Export compliance paperwork / documentation for agri and forest produce
- Verified supplier sourcing for Indian specialities
- Always describe what Vanya *does* (procurement, paperwork, supplier checks). Do not state or imply that Vanya is a manufacturer, certified exporter or licensed entity unless confirmed.

**Technical SEO**
- `app/sitemap.ts` listing all static and dynamic routes with `lastModified`; `app/robots.ts` pointing to it.
- Semantic HTML: one `<h1>` per page, logical `<h2>/<h3>`, landmarks (`header`, `main`, `nav`, `footer`), descriptive link text (no "click here").
- Clean, lowercase, hyphenated slugs. Breadcrumbs on service and product pages.
- Internal linking: service ↔ product ↔ process ↔ contact. Every page links to the CTA.
- `lang="en"` on `<html>`; `lang="hi"` on Hindi spans. Add `hreflang` only if a full Hindi version is built (phase 2).
- Images: `next/image`, explicit dimensions, descriptive alt, modern formats.
- 404s return a real 404 status. Redirects (if any) are 301.

**Structured data (JSON-LD, only with confirmed facts)**
- `Organization` (name, url, logo; add `address`, `telephone`, `email`, `legalName` **only after confirmed** — never placeholders).
- `WebSite`.
- `Service` for each service page (name, description, provider).
- `BreadcrumbList` on nested pages.
- **Do not** add `Product` offers/prices, `Review`, `AggregateRating`, certifications or `LocalBusiness` unless real data exists.
- Validate with Google's Rich Results Test and Schema.org validator.

**After launch:** verify in Google Search Console and Bing Webmaster Tools, submit the sitemap, check Core Web Vitals field data.

## 10. Performance and accessibility targets

**Performance (mid-range phone, mobile data)**
- Lighthouse mobile: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.
- LCP < 2.5 s, CLS < 0.1, INP < 200 ms.
- Ship minimal client JS; no UI kit that pulls large bundles. Budget: < 100 KB of first-load JS per route (gzip) — check with `next build` output.
- Fonts subsetted and preloaded via `next/font`. No render-blocking third-party scripts. No analytics until chosen; if added, use a light, privacy-respecting one loaded after interaction.

**Accessibility (WCAG 2.2 AA)**
- Colour contrast AA for all text and UI components (see §6).
- Full keyboard navigation, visible focus ring (3 px ochre, offset), skip link to main content.
- Form: real `<label>`s, `autocomplete` attributes, errors associated via `aria-describedby`, not colour-alone.
- Touch targets ≥ 44 px. Respect `prefers-reduced-motion` and `prefers-color-scheme`.
- Hindi text readable (see §6). Decorative SVG hidden from assistive tech; meaningful SVG has titles.

## 11. Using the skills environment

Canonical hub: `~/.local/share/ai-dev-skills/` (shared by Antigravity Desktop, Antigravity CLI `agy` and OpenCode). Manage with `ai-skills` (`list`, `status`, `verify`, `doctor`, `design-md`). Run `ai-skills verify` at the start of a session if anything looks off.

| Skill | Use it for | Rules for this project |
| :-- | :-- | :-- |
| `design-taste-frontend` (Taste Skill) | Raising visual quality: layout, spacing, hierarchy, typography. Use its `start`, `gate` and `inspect` scripts as its SKILL.md describes | Brand tokens in §6 are fixed. Reject any suggestion that adds hype, stock imagery, eco graphics or decorative motion. Keep it restrained |
| `web-design-guidelines` (Vercel) | Review UI code against Web Interface Guidelines before merge | Run on every new page/component. Fix findings or record why not in the PR notes |
| `image-to-code-skill` / `image-to-code` | Turning a reference screenshot or mockup into components | Only when a reference image is provided. Output must still use tokens, content files and the placeholder protocol |
| `awesome-design-md` | Browsing brand `DESIGN.md` files for structure and tone | Reference only. Do not copy another brand's palette, type or logo. Distil takeaways into this repo's `DESIGN.md` |
| `playwright-cli` | Real-browser verification and screenshots | See checks below |

**Playwright checks (run before calling a page done)**
1. Screenshots at 375, 768 and 1280 px widths, light (and dark if enabled).
2. **JavaScript disabled:** all content visible; form submits and reaches the thanks page.
3. **`prefers-reduced-motion: reduce`:** no animation runs; process fully visible.
4. Keyboard-only pass: tab order, focus visibility, skip link, form completion.
5. Accessibility snapshot: landmarks, headings, labels, names.
6. Scroll test on `/` and `/process`: line draws progressively; no layout shift.
7. Form: valid submit, invalid submit, honeypot filled.

## 12. Definition of done (per page)

- [ ] Content matches §3; no banned words, no unbacked claims; placeholders used where unconfirmed
- [ ] One `<h1>`, correct heading order, unique title and description, canonical set
- [ ] One clear CTA ("Request a lot quote" or "Talk to us")
- [ ] Mobile-first layout verified at 375 px; no horizontal scroll
- [ ] Works without JS; reduced-motion fallback verified
- [ ] AA contrast, keyboard pass, visible focus
- [ ] Animations use only `transform` and `opacity`
- [ ] `web-design-guidelines` review run; findings handled
- [ ] Lighthouse targets met (§10); `tsc` and ESLint clean
- [ ] JSON-LD contains only confirmed facts; in sitemap

## 13. Open decisions and facts to confirm

**Business facts (block launch):**
- Legal entity name and Hindi name
- Registered address
- Contact email, phone, and a named person (optional until approved)
- Per product: origin (district/state), availability (season, lot size), checks we actually perform, documents we actually prepare
- Any licences or registrations we may truthfully mention (none assumed)
- Privacy notice review

**Technical decisions:**
- Domain and `NEXT_PUBLIC_SITE_URL`
- Host (Vercel or other)
- Email provider (Resend or SMTP) and the monitored inbox
- Whether to add a Hindi version (phase 2)
- Analytics (none for v1 unless chosen)

## 14. Build order

1. Scaffold: Next.js + TypeScript + Tailwind, tokens, fonts, layout, header/footer, logo mark.
2. Content files and `site-config` with placeholders; `check-placeholders` script.
3. Home page (all six sections) including the scroll-drawn process.
4. `/contact` with the working no-JS form and real email delivery; `/contact/thanks`.
5. Services index and six service pages.
6. Products index and three product pages.
7. `/process`, `/about`, `/privacy`, 404.
8. SEO layer: metadata helpers, sitemap, robots, OG images, JSON-LD.
9. Skills review passes (`web-design-guidelines`, `design-taste-frontend`), Playwright checks, Lighthouse.
10. Resolve placeholders, confirm zero remain with `pnpm placeholders`, launch, submit sitemap.

## 15. Working agreements for AI agents

- Read this file before changing anything. Ask before adding pages, dependencies or claims not listed here.
- Prefer small, reviewable changes. Explain what changed and why.
- Never invent business facts, numbers, names, addresses, certifications or testimonials. Use `TODO_CONFIRM:` instead.
- Never fake form submission or email delivery.
- Keep client JavaScript minimal; justify every new dependency.
- When a skill's advice conflicts with §3, §6 or §7, follow this file and say so.
- Update this file when a decision in §13 is resolved.
