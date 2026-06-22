# Stampt Design System

> **Working title:** Stampt  
> **Type:** Mobile-first web app  
> **Concept:** Turn personal photos into vintage illustrated postage stamps, organised into trip and theme collections.

---

## What Is Stampt?

Stampt is a consumer mobile app that uses AI image generation to transform personal photos into single-ink vintage postage stamps — in the style of mid-century natural-history engravings, risograph prints, and archival botanical illustration. Users collect their stamps into themed albums (trips, subjects, moods) and can share or print them.

The brand world: a hand-bound travel journal crossed with a postal museum. Nostalgic collector's archive, tactile paper textures, museum-label restraint. Confident, warm, a little analog.

---

## Sources Provided

| Source | Notes |
|---|---|
| `uploads/IMG_7742–7748.jpg` | 7-slide Instagram carousel (`@thezamizafar`) showing the "vintage AI stamp" technique — reference for stamp aesthetic, color language, and type direction |
| `uploads/Novela-DisplayRegular.otf` | Display serif, copied to `assets/fonts/` |
| `Stamps/` (local mount) | Codebase — was empty at time of build |

No Figma file was provided. Design system was built from the uploaded materials and the product brief.

---

## CONTENT FUNDAMENTALS

### Voice & Tone
- **Warm, precise, quietly poetic.** Not chatty. Not minimalist tech-speak. The writing sounds like a museum label or a handwritten travel note — factual but evocative.
- **First person possessive:** "Your stamps", "My Collections" — never "the user's stamps".
- **No emoji.** The brand uses archival illustration instead.
- **Minimal punctuation in labels.** Dots and middle dots (·) rather than commas. Colons for list headers.
- **Capitalise proper nouns and titles.** Not every noun. "Collection" is lowercase unless it's a product feature name.

### Copy Examples
| Context | ✓ Good | ✗ Avoid |
|---|---|---|
| CTA | "Create Stamp" | "Generate your stamp!" |
| Empty state | "No stamps yet. Start with a photo." | "You haven't created any stamps yet 😊" |
| Badge | "Botanical" | "🌿 Plants" |
| Caption placeholder | "e.g. Kyoto, November" | "Add a caption..." |
| Section label | "My Collections" | "YOUR COLLECTIONS 🗂️" |

### Casing
- **Headings/titles:** Title Case for proper nouns; sentence case for prose headings
- **Buttons & CTAs:** Title Case, uppercase rendered via CSS `text-transform`
- **Stamp labels & series metadata:** ALL CAPS, wide tracking — these are stamp typography, not UI typography
- **Body / secondary text:** Sentence case

### Numbers & Metadata
Stamps carry denomination numerals (stylistic, not literal currency). Dates appear in archival format: `XI·2025` or `2026.05.08`, not `November 2025`.

---

## VISUAL FOUNDATIONS

### Colors
- **Base surfaces:** Warm off-white (`#F7F2E9` page, `#EDE5D0` cards, `#F0EAD6` stamp paper). All three are distinct paper tones — don't flatten them to a single white.
- **Ink:** `#1C1810` (near-black with warm undertone). Text, borders, filled buttons.
- **Muted ink:** `#4A4236`, `#8C7E6E` — secondary text and captions.
- **Four ink families** (accent / category colours): Forest, Terracotta, Indigo, Sepia — see `tokens/colors.css`.
- **No gradients.** No glassmorphism. No generic blue primary.

### Typography
- **Novela Display Regular** (`assets/fonts/Novela-DisplayRegular.otf`): Display serif for stamp labels, hero headings, collection titles. Elegant, slightly archival character. Used at 18px–68px.
- **DM Sans** (Google Fonts, weights 300/400/500/600): Humanist sans for all UI chrome — buttons, labels, captions, navigation, body copy. Used at 9px–18px.
- **DM Mono** (Google Fonts): Stamp metadata, coordinates, denomination numerals in UI contexts.
- Type scale: see `tokens/typography.css`. Prefer the named tokens (`--text-sm`, `--text-base`, etc.) over arbitrary px values.

### Spacing
4px base unit. Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128px. More generous than typical 2026 mobile apps — whitespace is part of the tactile feel. See `tokens/spacing.css`.

### Backgrounds & Texture
- **Paper grain texture:** Subtle SVG feTurbulence noise overlay at ~3% opacity on `body::before`. Applied to the page background only — NEVER layered on top of stamp images themselves.
- **Full-bleed backgrounds:** The warm cream is the dominant surface. Dark ink (`#1C1810`) is used for headers and high-contrast sections only.
- **No photographic backgrounds.** No gradients as backgrounds.

### Border Radii
Old-fashioned, restrained. Use `--radius-sm` (2px) for buttons and inputs; `--radius-md` (4px) for cards; `--radius-none` for stamp frames. Avoid anything larger than 8px in UI (stamps are sharper-edged than a typical 2026 consumer app).

### Cards
Stamp cards: cream paper background (`--surface-stamp`), perforated edges via CSS mask, monochrome ink treatment. Drop-shadow via `filter: drop-shadow(...)` (not `box-shadow`) so the shadow follows the perforated silhouette.  
Collection cards: slightly deeper cream (`--surface-card`), `--shadow-sm`, 2–4px radius.

### Shadows
`--shadow-stamp` is the primary shadow for stamp cards: `2px 3px 10px rgba(28,24,16,0.22)`. Always applied as `filter: drop-shadow(...)` on the stamp wrapper, not `box-shadow`, so it follows the perforated outline.

### Buttons — "Pressed/Stamped" Feel
Primary and ink-family buttons have a `0 3px 0 <shadow-color>` box-shadow creating a raised letterpress look. On `:active`, the element translates `translateY(3px)` and the shadow collapses — simulating pressing a rubber stamp onto paper.

### Animation & Easing
`--ease-stamp: cubic-bezier(0.25, 0.46, 0.45, 0.94)` — the house easing. Transitions are short: 80ms for press/snap, 160ms for hover, 280ms for page-level transitions. No bounce, no spring physics. No infinite decorative loops.

### Hover States
- Buttons: subtle background tint (`rgba(28,24,16,0.05)`); filled buttons remain solid colour
- Stamp cards: `translateY(-2px)` lift + deeper drop-shadow
- Links/ghost: opacity 0.72

### Press States
- Filled buttons: `translateY(3px)`, shadow → 0 (stamp press simulation)
- Secondary buttons: inset shadow (`--shadow-pressed`)

### Borders
Borders are warm-gray (`#C8BEA8`), 1–1.5px. Inputs focus to ink-black (`1.5px solid #1C1810`). Error states: terracotta (`--color-terra-1`). No coloured left-border accent cards.

### Iconography
No icon set is in use yet — the codebase was empty. Unicode characters (·, ●) are used sparingly for UI punctuation. Recommend adopting **Phosphor Icons** (thin/regular weight, consistent with the humanist sans aesthetic) when iconography is introduced. Do not use emoji.

### Color Vibe of Imagery
All generated stamp art is single-ink on warm off-white paper. Ink colours come from the four families. The "image" is a monochrome engraving — no photorealistic colour, no gradients within the stamp art.

### Layout
Mobile-first, 390px design width. Fixed bottom navigation or bottom-sheet CTAs. No persistent top navigation bar (stamps and collections fill the viewport). Safe-area insets respected.

### Use of Transparency and Blur
Sparingly. `rgba()` tints for badge backgrounds and hover states. No backdrop-filter blur (conflicts with the analog aesthetic). No frosted glass.

---

## ICONOGRAPHY

No icon system has been implemented yet (codebase was empty). Guidelines for when icons are introduced:

- **Recommended set:** Phosphor Icons (thin/regular stroke weight). Consistent with DM Sans's humanist warmth.
- **Size:** 20px for nav icons, 16px for inline icons, 24px for hero/onboarding.
- **Colour:** Always `--color-ink` or `--color-ink-muted`. Never coloured icons except within badge/category contexts.
- **No emoji.** No hand-drawn SVG icons — use a consistent system.
- **Unicode punctuation used as quasi-icons:** `·` (middle dot) as separator, `●` as dot indicator in badges.

---

## File Index

```
styles.css                    Global CSS entry point (imports only)
tokens/
  colors.css                  All color custom properties
  typography.css              @font-face, Google Fonts, type scale tokens
  spacing.css                 Spacing scale, radii, shadows, transitions
assets/
  fonts/
    Novela-DisplayRegular.otf Display serif webfont
guidelines/
  style-tile.html             Master style tile (main design spec)
  colors-base.card.html       Base palette DS card
  colors-families.card.html   Ink families DS card
  type-display.card.html      Novela Display specimen card
  type-body.card.html         DM Sans scale card
  spacing.card.html           Spacing scale visual card
  motifs.card.html            Perforated edge, postmark, radii, shadows
components/
  core/
    Button.jsx + .d.ts        Primary interactive control
    Badge.jsx + .d.ts         Category / status label
    Input.jsx + .d.ts         Text field
    StampCard.jsx + .d.ts     Stamp display card with perforated edges
    PerforatedDivider.jsx/.d.ts Horizontal perf-edge section separator
    components.card.html      DS tab card showing all core components
readme.md                     This file
SKILL.md                      Agent skill manifest
```

---

## Next Steps

1. **Approve or revise the style tile** (`guidelines/style-tile.html`)
2. **Confirm font:** Novela Display Regular is installed; verify the letterforms match your vision, especially at small sizes (stamp labels, 14–18px).
3. **Provide app screens or Figma** to build the mobile UI kit against real product designs.
4. **Icon system:** Confirm Phosphor or provide preferred icon set.
