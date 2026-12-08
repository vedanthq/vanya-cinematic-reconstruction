# Vanya — The Living Trade Journey (reconstruction)

This is a newly reconstructed, self-contained static website, not the exact source archive or commit of the previously published private Sites preview. The original deployment source could not be retrieved. All nine original generated artwork PNGs from the conversation are included unmodified under `assets/original/`; optimized WebP copies power this version. The original business context is included as `CONTEXT.md`. The cinematic direction intentionally departs from its older no-imagery constraint per the conversation. No business details or email delivery have been invented.

## Run locally

Open `index.html` in your browser, or from this directory run:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. No npm dependencies or external resources are required. The scroll timeline uses plain JavaScript, CSS and locally stored artwork. Without JavaScript, scenes remain visible in sequence. Reduced motion disables the scroll animation when enabled before load.

## Contents
- index.html — cinematic scenes, navigation, services and disabled enquiry form
- styles.css — responsive visual design
- journey.js — reversible scroll timeline and chapter navigation
- assets/ — optimized images and original PNGs
- CONTEXT.md — original business requirements

## Limitations
This is an approximation, not a byte-for-byte export of the private website. Tree growth, fruit movement, paperwork and cargo use composited 2D effects, not real-time 3D or video. The enquiry form is disabled. No real transactions or shipping operations are represented. This static prototype is not the full Next.js multi-page production project described in CONTEXT.md. Production, accessibility and mobile performance targets require further testing. No private credentials are included.
