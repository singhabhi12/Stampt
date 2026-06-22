# Stampt

Turn personal photos into vintage illustrated postage stamps, organised into
trip and theme collections.

A mobile-first, responsive React app implementing the **Stampt Design System**
(claude.ai/design). The full creation flow and collection browsing are wired
into a single navigable prototype.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
```

On desktop the app renders in a centered column (max 520px) with subtle
borders. On mobile it fills the viewport edge-to-edge — no phone mockup frame.

## What's implemented

The seven designed screens, connected into the real product flow:

| Screen | Route | Notes |
|---|---|---|
| Home | `home` | Collections grid + empty state + bottom nav |
| Capture | `capture` | Real camera / library photo picker → crop & frame |
| Ink & Theme Picker | `ink` | Live preview, four ink families, theme packs |
| Stage 1 — Engraving | `stage1` | Processing → bare engraving checkpoint |
| Final Stamp | `final` | Composited stamp + live-editable label → save |
| Collection Album | `album` | Cover stamp, grid, cover selection, options sheet |
| Stamp Detail | `detail` | Hero stamp, metadata, export sheet |

Plus an **All Stamps** gallery and a **Profile** record behind the bottom nav.

### Flow

`Home → Create → Capture → Crop → Ink & Theme → Engraving (Stage 1) → Final
Stamp → Save`. Tap a collection on Home to open its **Album**; tap a stamp to
open its **Detail**.

## How stamps are rendered

- **Perforated edges** — a CSS `mask` of radial-gradient holes (`src/lib/stamp.js`).
- **Single-ink engraving** — a captured photo is run through a per-family CSS
  `filter` chain (grayscale → sepia → hue-rotate → saturate). With no photo, a
  CSS crosshatch stands in, consistent with the archival aesthetic.
- **Theme frames & postmark** — SVG overlays (`src/components/StampFrames.jsx`)
  aligned to shared stamp geometry.

No backend and no AI service are required: the "generation" is the deterministic
ink filter, exactly as expressed in the design system.

## Architecture

```
src/
  index.css                Design tokens (colours/type/spacing) + responsive layout
  lib/stamp.js             Stamp constants: ink families, themes, geometry, masks
  state/AppContext.jsx     App state + lightweight stack navigator + draft/save
  data/seed.js             Sample collections & stamps
  components/               BottomNav, Button, Stamp, …
  screens/                  The seven screens + StampsGallery + Profile
```

### Fonts

`DM Sans` / `DM Mono` load from Google Fonts. For the `Novela Display` brand
serif, drop `Novela-DisplayRegular.otf` into `public/fonts/` (see the README
there); a Palatino-class fallback is used otherwise.
