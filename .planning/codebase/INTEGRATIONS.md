# External Integrations

**Analysis Date:** 2026-12-08

## Summary

**None.** This workspace is a completely standalone, offline-capable static prototype (`index.html`, `styles.css`, `journey.js`, `assets/`). It makes zero external network requests at runtime.

## Third-Party Services & APIs

| Category | Status | Observations |
| :--- | :--- | :--- |
| **CDNs & Libraries** | None | No external scripts, stylesheets, or npm packages; all CSS and JS live in `styles.css` and `journey.js` |
| **Font Providers** | None | Uses system fonts (`Arial, sans-serif` and `Georgia, serif`); no Google Fonts `<link>` or `@import` |
| **Backend / Form Delivery** | Disabled | The `#enquiry` `<form>` in `index.html` has no `action` or `method` and wraps all inputs in `<fieldset disabled>` with the notice: *"This is an offline design prototype. Enquiry delivery is not configured."* |
| **Analytics & Tracking** | None | No analytics, tag managers, or telemetry scripts |
| **Search Indexing** | Disabled | `<meta name="robots" content="noindex,nofollow">` in `index.html` |
| **Authentication / Database** | None | No user accounts, sessions, cookies, or persistence |

## Planned Integrations (Not Implemented)

`CONTEXT.md` outlines integrations intended for the future Next.js production build, none of which exist in this workspace:
- **Font Hosting:** `next/font/google` for `IBM Plex Sans` and `Noto Sans Devanagari` (`CONTEXT.md` §6)
- **Transactional Email:** Resend or SMTP via `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, and `EMAIL_PROVIDER_API_KEY` (`CONTEXT.md` §5, §13)
- **Hosting & Search:** Vercel or Node host near India; Google Search Console and Bing Webmaster Tools post-launch (`CONTEXT.md` §8, §9)
